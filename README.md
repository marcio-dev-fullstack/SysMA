# 🌳 SisMA — Sistema de Meio Ambiente

[![React 19](https://img.shields.io/badge/React-19.0.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7.2-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.0.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.0-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-PostGIS-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![GitHub Actions](https://img.shields.io/badge/CI%2FCD-GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)](https://github.com/features/actions)

> **Solução Digital GovTech para Gestão, Licenciamento Ecológico, Fiscalização Ambiental Municipal e Consulta Pública.**

O **SisMA (Sistema de Meio Ambiente)** é uma plataforma municipal integrada projetada para modernizar e digitalizar a gestão pública ambiental. Desenvolvida sob os mais rigorosos padrões de engenharia de software, a solução unifica o fluxo completo de licenciamento (da solicitação à emissão digital com QR Code), fiscalização de campo georreferenciada, zoneamento WebGIS com suporte a **PostGIS**, auditoria imutável e canal direto de transparência ao cidadão.

---

## 🌟 Destaques de Última Geração

### 🔑 Gestão de Licença & Trava de Segurança Automática
* **Relógio de Contagem Regressiva (90 a 0 dias)**: Monitoramento contínuo no cabeçalho do sistema e no painel de autenticação.
* **Bloqueio Server-Side por Row Level Security (RLS)**: Ao atingir **0 dias**, a escrita no banco de dados para os perfis de **Analista** e **Fiscal** é automaticamente bloqueada no PostgreSQL/Supabase. Apenas o perfil **Administrador (ADM)** mantém autorização para renovação da chave (+90 dias).
* **Notificações Diárias via WhatsApp**: Disparo automático programado (`pg_cron` + Edge Functions) do 5º ao 0º dia para alertas nos telefones dos servidores cadastrados.
* **Simulador Interativo de Testes**: Painel no login para validação instantânea dos cenários de 90d, 15d, 5d, 1d, 0d (bloqueado) e renovação por +90 dias.

---

## 🚀 Módulos do Sistema

| Módulo | Componente | Descrição Funcional |
| :--- | :--- | :--- |
| **Autenticação & RBAC** | `Login.tsx` | Controle de acesso multifator para ADM, Analistas, Fiscais e Cidadãos com trava de segurança. |
| **Painel de Indicadores** | `Dashboard.tsx` | Métricas ecológicas em tempo real, licenças emitidas, ordens de serviço e preview WebGIS. |
| **Gestão de Licenciamento** | `Licenciamento.tsx` | Tabela dinâmica de processos com busca multifator e filtros por status operacional. |
| **Wizard em 4 Etapas** | `NovaLicencaWizard.tsx` | Formulário guiado: Requerente, Localização WebGIS, Enquadramento (PMP/Porte) e Anexos em PDF. |
| **Certificação Digital** | `DetalheProcesso.tsx` | Emissão de parecer técnico e geração de licença digital em PDF com QR Code de autenticidade. |
| **Fiscalização & Autuação** | `Fiscalizacao.tsx` / `NovoAutoInfracao.tsx` | Gestão de vistorias de campo, lavratura de autos com cálculo de multas e fotos georreferenciadas. |
| **Ouvidoria & Cidadão** | `Denuncias.tsx` | Registro anônimo de denúncias ambientais com acompanhamento por código de protocolo. |
| **WebGIS & Zoneamento** | `ZoneamentoGIS.tsx` | Análise espacial em PostGIS para verificação de sobreposição com APPs e Unidades de Conservação. |
| **Matriz de Taxas** | `EnquadramentoAtividades.tsx` | Tabela parametrizada por Potencial Poluidor Degradador (PMP) e Porte da atividade. |
| **Transparência Pública** | `ConsultaPublica.tsx` | Validação pública de autenticidade de licenças por CNPJ ou Número do Processo. |
| **Trilha de Auditoria** | `Auditoria.tsx` | Audit log imutável de todas as ações de criação, edição e exclusão no sistema. |

---

## 🛠️ Arquitetura e Tecnologias

```
SisMA Architecture Stack
├── Front-end: React 19 | TypeScript 5.7 | Vite 6.0 | Tailwind CSS v4 | Lucide Icons
├── Back-end: Supabase (PostgreSQL 15+) | PostGIS | Row Level Security (RLS)
├── Serverless & Automation: Edge Functions (Deno) | pg_cron | pg_net
└── CI/CD & Hosting: GitHub Actions (Node 22) | GitHub Pages (Static SPA)
```

---

## 💻 Como Executar o Projeto Localmente

### Pré-requisitos
* **Node.js**: v22.0.0 ou superior
* **npm**: v10.0.0 ou superior

### Passo a Passo

```bash
# 1. Clone o repositório
git clone https://github.com/marcio-dev-fullstack/SysMA.git
cd SysMA

# 2. Instale as dependências do projeto
npm install

# 3. Configure as variáveis de ambiente
cp .env.example .env

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

Acesse no seu navegador: **`http://localhost:5173/`**

---

## 🗄️ Configuração do Supabase & Banco de Dados

### 1. Aplicação do Schema & Políticas RLS
Acesse o **SQL Editor** no painel do Supabase e execute os scripts localizados em `supabase/migrations/`:

1. `20261208000000_sisma_v3_schema_and_rls.sql`: Ativação do **PostGIS**, tabelas de licenciamento, RBAC e trava de escrita via RLS.
2. `20261208000100_sisma_v4_cron_and_webhooks.sql`: Configuração das extensões `pg_cron` e `pg_net` para disparo automático diário às 08:00 AM dos alertas do WhatsApp.

### 2. Variáveis de Ambiente (`.env`)

```env
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-anon-aqui
```

---

## 📦 Pipeline CI/CD (GitHub Actions & GitHub Pages)

O projeto possui integração contínua configurada no arquivo `.github/workflows/deploy.yml`:

* **Validação TypeScript**: Executa `npx tsc --noEmit` antes do build.
* **Build de Produção**: Gera os artefatos estáticos otimizados via Vite 6.
* **Publicação Automática**: Envia a build pronta diretamente para o **GitHub Pages**.

---

## 🏢 Desenvolvido por Zentix Engenharia & Tecnologia

**Zentix Engenharia & Tecnologia** — Soluções de alta performance em engenharia e tecnologia GovTech.
* 🌐 **Website**: <a href="https://zentix.eng.br" target="_blank" rel="noopener noreferrer">https://zentix.eng.br</a>

* **Responsável Técnico**: Marcio Rodrigues de Oliveira
* **WhatsApp**: (62) 99646-6033
* **E-mail**: eng.marcioro@gmail.com
* 📍 **Endereço**: Av. Portugal, 1148, Quadra L29, Lote 1E, Sala C2501, Setor Marista, Goiânia - GO, CEP 74150-030

Zentix Engenharia & Tecnologia.
© 2022. Todos os direitos reservados.
