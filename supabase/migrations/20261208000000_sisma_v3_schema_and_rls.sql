-- ===================================================
-- SisMA v3.0.0 - Schema de Banco de Dados e Políticas RLS
-- ===================================================

-- 1. Habilitar Extensão PostGIS para Operações Geospaciais
CREATE EXTENSION IF NOT EXISTS postgis;

-- 2. Tabela de Licença do Sistema
CREATE TABLE IF NOT EXISTS public.licenca_sistema (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    chave_licenca VARCHAR(255) NOT NULL,
    dias_restantes INT NOT NULL DEFAULT 90,
    status VARCHAR(50) NOT NULL DEFAULT 'ATIVA', -- 'ATIVA', 'ALERTA', 'EXPIRADA'
    data_renovacao TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Inserir Registro Inicial da Licença se não existir
INSERT INTO public.licenca_sistema (chave_licenca, dias_restantes, status)
SELECT 'SISMA-LICENCE-2026-KEY', 90, 'ATIVA'
WHERE NOT EXISTS (SELECT 1 FROM public.licenca_sistema);

-- 4. Função Helper para Verificar se a Licença está Válida
CREATE OR REPLACE FUNCTION public.is_licenca_valida()
RETURNS BOOLEAN AS $$
DECLARE
    v_dias INT;
BEGIN
    SELECT dias_restantes INTO v_dias FROM public.licenca_sistema LIMIT 1;
    IF v_dias <= 0 THEN
        RETURN FALSE;
    END IF;
    RETURN TRUE;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 5. Tabela de Usuários (RBAC)
CREATE TABLE IF NOT EXISTS public.usuarios (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nome VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    perfil VARCHAR(50) NOT NULL, -- 'ADM', 'ANALISTA', 'FISCAL', 'CIDADAO'
    whatsapp VARCHAR(20),
    ativo BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Tabela de Processos de Licenciamento
CREATE TABLE IF NOT EXISTS public.processos_licenciamento (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    numero_processo VARCHAR(50) UNIQUE NOT NULL,
    requerente VARCHAR(255) NOT NULL,
    cnpj_cpf VARCHAR(20) NOT NULL,
    atividade VARCHAR(255) NOT NULL,
    porte VARCHAR(50) NOT NULL,
    potencial_poluidor VARCHAR(50) NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'EM_ANALISE', -- 'EM_ANALISE', 'APROVADO', 'INDEFERIDO'
    geom GEOMETRY(Point, 4326),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. Ativação do RLS nas Tabelas
ALTER TABLE public.processos_licenciamento ENABLE ROW LEVEL SECURITY;

-- 8. Política RLS: Usuários ADM têm acesso total sempre
CREATE POLICY rls_adm_full_access ON public.processos_licenciamento
    FOR ALL
    TO authenticated
    USING (
        (SELECT perfil FROM public.usuarios WHERE id = auth.uid()) = 'ADM'
    );

-- 9. Política RLS: Analistas e Fiscais só escrevem se a licença estiver VÁLIDA
CREATE POLICY rls_analista_fiscal_write ON public.processos_licenciamento
    FOR INSERT
    TO authenticated
    WITH CHECK (
        public.is_licenca_valida() AND 
        (SELECT perfil FROM public.usuarios WHERE id = auth.uid()) IN ('ANALISTA', 'FISCAL')
    );

-- 10. Política RLS: Leitura pública para consulta
CREATE POLICY rls_public_select ON public.processos_licenciamento
    FOR SELECT
    TO public
    USING (true);
