# 🌳 SisMA - Sistema de Meio Ambiente (v3.0.0 Oficial)

**Stack Tecnológica**: React 19 | TypeScript 5.7 | Vite 6.0 | Tailwind CSS v4 | Supabase (PostGIS) | GitHub Actions CI/CD

O **SisMA (Sistema de Meio Ambiente)** é uma solução digital de governança pública municipal voltada para a gestão de processos ambientais, licenciamento ecológico, fiscalização de campo, autos de infração e WebGIS georreferenciado.

---

## 🚀 Novidades e Melhorias da Versão v3.0.0

1. **Segurança Avançada de Licenciamento Server-Side**:
   - Validação contínua da chave de licença de uso (90 a 0 dias).
   - Bloqueio automático no nível de banco de dados via **Supabase RLS (Row Level Security)** quando restarem 0 dias para perfis não-administradores.
   - Exceção de acesso garantida exclusivamente para o perfil **ADM (Administrador)** para renovação da chave.

2. **Notificações Automatizadas via WhatsApp**:
   - Módulo preparado para envio diário de alertas de expiração do 5º ao 0º dia para telefones cadastrados de fiscais, analistas e administradores.

3. **Arquitetura Estabilizada**:
   - Tratamento global de erros com `ErrorBoundary.tsx` no React 19.
   - Checagem estática rigorosa de tipos TypeScript antes da etapa de build no pipeline do GitHub Actions (`.github/workflows/deploy.yml`).
   - Repositório higienizado sem artefatos compilados ou `node_modules` versionados.

---

## 📦 Módulos Integrados no Sistema

| Módulo | Arquivo Principal | Descrição |
| :--- | :--- | :--- |
| **01. Login & Licença** | `Login.tsx` | Autenticação RBAC (4 perfis) e simulador interativo de licença. |
| **02. Dashboard** | `Dashboard.tsx` | Indicadores em tempo real, contadores de licenças e vistorias. |
| **03. Licenciamento** | `Licenciamento.tsx` | Gestão de processos com filtros por status e busca avançada. |
| **04. Wizard de Licença** | `NovaLicencaWizard.tsx` | Formulário em 4 etapas (Requerente, WebGIS, Enquadramento, PDF). |
| **05. Detalhes & Emissão** | `DetalheProcesso.tsx` | Parecer técnico e emissão de certificado digital com QR Code. |
| **06. Fiscalização** | `Fiscalizacao.tsx` | Ordens de serviço para fiscais de campo. |
| **07. Auto de Infração** | `NovoAutoInfracao.tsx` | Autuação com cálculo automático de multas e anexos georreferenciados. |
| **08. Denúncias** | `Denuncias.tsx` | Portal do cidadão para registro anônimo e protocolo de acompanhamento. |
| **09. WebGIS & Zoneamento** | `ZoneamentoGIS.tsx` | Consulta de sobreposição com APPs e UCs em PostGIS. |
| **10. Usuários & Servidores** | `GestaoUsuarios.tsx` | Controle de permissões (RBAC) e telefones de alerta. |
| **11. Tabela de Taxas** | `EnquadramentoAtividades.tsx` | Classificação por Potencial Poluidor (PMP) e Porte. |
| **12. Consulta Pública** | `ConsultaPublica.tsx` | Validação pública de certificados por CNPJ/Processo. |
| **13. Trilha de Auditoria** | `Auditoria.tsx` | Registro imutável de segurança das operações. |

---

## 🛠️ Como Executar Localmente

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Compilar para produção
npm run build
```

Acesse no navegador: `http://localhost:5173/`

---

© 2026 **SisMA / Zentix Engenharia & Tecnologia**. Todos os direitos reservados.
