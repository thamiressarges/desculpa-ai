# TASKS.md — DesculpaAI

**Versão:** 1.0  
**Base:** PRD.md (v1.2 aprovado) + DESIGN_SYSTEM.md (v1.0)  
**Status:** Planejado — aguardando aprovação  
**Stack:** Vite + React + TypeScript + Tailwind CSS + Supabase  
**Regra:** nenhuma API ou banco de dados na Onda 1; dados mockados em `src/mocks/`.

---

## ONDA 1 — Interface e Protótipo Visual (Design-First)

Objetivo: construir todo o visual, componentes reutilizáveis e telas navegáveis com dados mockados. Sem Supabase, sem Edge Functions, sem autenticação real. Estados visuais: normal, vazio, loading, erro.

---

### TASK-001 — Setup do projeto Vite + React + TypeScript + Tailwind CSS
**RF:** RNF-001 (stack tecnológica)  
**Depende de:** —  
**Prioridade:** Crítica  
**Complexidade:** P  
**Status:** Concluída (Issue #29, PR #30, merged em main)

**Critérios de aceite:**
- [x] `npm run dev` roda em localhost sem erros.
- [x] `npm run build` concluído com sucesso.
- [x] TypeScript compila sem erros (`tsc --noEmit`).
- [x] `.env.example` presente e sem valores sensíveis.

---

### TASK-002 — Tokens de design (variáveis CSS --ds-*) e tema Tailwind
**RF:** DESIGN_SYSTEM (seções 2 a 8)  
**Depende de:** TASK-001  
**Prioridade:** Crítica  
**Complexidade:** P  
**Status:** Concluída (Issue #1, PR #43, merged em main)

Criar `src/styles/design-tokens.css` com variáveis `--ds-*` (cores primária/secundária/accent/neutras/semânticas, tipografia, espaçamento, border-radius, sombras) para modos light e dark.  
Mapear `theme.extend.colors` do Tailwind para os tokens (`primary`, `background`, `text-primary`, etc.).  
Registrar fonte `Inter` (Google Fonts ou fontsource).

**Critérios de aceite:**
- [x] Classes Tailwind (`bg-primary`, `text-primary`, `border-border`, etc.) resolvem para os tokens `--ds-*`.
- [x] Modo escuro ativado via classe `dark` do Tailwind.
- [x] Fonte Inter aplicada globalmente.
- [x] Mapeamento `--color-*` completo (hover/active/disabled para primary, secondary, error, border-hover) em light e dark.

---

### TASK-003 — Componentes base: Botão, Input, Select, Textarea
**RF:** DESIGN_SYSTEM (seção 6.1 a 6.4)  
**Depende de:** TASK-002  
**Prioridade:** Crítica  
**Complexidade:** M  
**Status:** Concluída (Issue #2, PR #32, merged em main)

Implementar componentes reutilizáveis com tamanhos `sm`/`md`/`lg` e estados `default`/`hover`/`active`/`focus`/`disabled`/`loading`.  
Botão com variantes `primary`/`secondary`/`ghost`/`danger`/`loading`.  
Input e Select com estados `default`/`focus`/`error`/`disabled`.  
Textarea redimensionável apenas verticalmente.

**Critérios de aceite:**
- Cada componente renderiza em todos os tamanhos (`sm`, `md`, `lg`).
- Todos os estados (`default`, `hover`, `focus`, `disabled`, `loading`) estão implementados e visuais.
- Cores, padding, altura, border-radius e fonte seguem DESIGN_SYSTEM seção 6.

---

### TASK-004 — Componentes base: Card, Badge, Modal, Tabela, Skeleton
**RF:** DESIGN_SYSTEM (seção 6.5 a 6.9)  
**Depende de:** TASK-003  
**Prioridade:** Alta  
**Complexidade:** M  
**Status:** Concluída (Issue #3, PR #33, merged em main)

Implementar Card (padding, border-radius, sombra), Badge (variantes semânticas), Modal acessível (`aria-modal="true"`, `role="dialog"`, fecha com `Esc`, clique no backdrop, foco gerenciado, `aria-labelledby`), Tabela (células, zebra striping opcional, hover de linha, estado vazio), Skeleton (shimmer animado, border-radius variado).

**Critérios de aceite:**
- Modal fecha com tecla `Esc` e clique no backdrop (exceto ações destrutivas, que usam apenas `Esc` e botão "Cancelar").
- Foco move para primeiro elemento interativo ao abrir modal e retorna ao elemento de origem ao fechar.
- Tabela renderiza estado vazio com ícone grande, título h3, descrição e CTA centralizado.
- Skeleton tem animação shimmer de 1.5s, infinite, ease-in-out.

---

### TASK-005 — Sistema de Toasts (top-right, 3–4s, aria-live="polite")
**RF:** RF-013, RF-014, RNF-006  
**Depende de:** TASK-001  
**Prioridade:** Alta  
**Complexidade:** P  
**Status:** Concluída (Issue #4, PR #34, merged em main)

Configurar biblioteca de toasts (`sonner` ou `react-hot-toast`) posicionada no canto superior direito (`top-right`).  
Duração de 3–4 segundos com botão de fechar manual.  
`aria-live="polite"` para anunciadores de tela.  
Usado para cópia, salvamento, exclusão e autenticação.

**Critérios de aceite:**
- Toasts aparecem exclusivamente no canto superior direito.
- Permanecem 3–4 segundos e permitem fechamento manual.
- Possuem `aria-live="polite"`.

---

### TASK-006 — Mocks de dados em `src/mocks/` (desculpas, categorias, tons, usuários)
**RF:** RF-008, RF-012  
**Depende de:** TASK-001  
**Prioridade:** Alta  
**Complexidade:** P  
**Status:** Concluída (Issue #5, PR #35, merged em main)

Criar `src/mocks/excuses.ts`, `src/mocks/categories.ts`, `src/mocks/tones.ts` e `src/mocks/users.ts`.  
Dados realistas e consistentes com o esquema da tabela `public.excuses` (PRD seção 6): `id`, `user_id`, `situation` (≤500 chars), `category` (`Trabalho`, `Família`, `Amigos`), `tone` (`Engraçado`, `Sério`, `Triste`), `excuse_text`, `created_at`.

**Critérios de aceite:**
- Mocks importáveis e tipados com TypeScript.
- Valores de `category` e `tone` restritos aos permitidos pelo PRD.
- Pelo menos 5 desculpas mockadas por usuário mockado.

---

### TASK-007 — Navbar dinâmica (visitante vs autenticado)
**RF:** RF-007  
**Depende de:** TASK-003, TASK-004  
**Prioridade:** Crítica  
**Complexidade:** M  
**Status:** Concluída (Issue #6, PR #36, merged em main)

**Critérios de aceite:**
- [x] Navbar reflete o estado de autenticação (mockado em Onda 1).
- [x] Links funcionam e navegam entre rotas.
- [x] Visual coerente com DESIGN_SYSTEM (cores, tipografia, estados hover/active).
- [x] Navbar aparece em todas as páginas (/, /login, /registro, /gerador, /minhas-desculpas).
- [x] Links Home e Login removidos da Navbar visitante (apenas Cadastro permanece).
- [x] Cursor pointer no botao Entrar.

Componente `Navbar` fixo no topo (64px desktop / 56px mobile).  
Visitante: links `Home`, `Login`, `Cadastro`.  
Autenticado: links `Gerador de Desculpas`, `Minhas Desculpas`, exibição do e-mail do usuário, botão `Logout`.  
Estados link ativo/inativo/hover, responsividade mobile (menu hamburguer ou adaptação visual).

**Critérios de aceite:**
- Navbar reflete o estado de autenticação (mockado em Onda 1).
- Links funcionam e navegam entre rotas.
- Visual coerente com DESIGN_SYSTEM (cores, tipografia, estados hover/active).

---

### TASK-008 — Página Home (`/`) com CTA "Começar" e redirecionamento inteligente
**RF:** RF-001, RF-002  
**Depende de:** TASK-006, TASK-007  
**Prioridade:** Crítica  
**Complexidade:** P  
**Status:** Concluída (Issue #8, PR #37, merged em main)

**Critérios de aceite:**
- [x] CTA "Começar" funciona e redireciona conforme estado de auth.
- [x] Visual alinhado ao DESIGN_SYSTEM (títulos h1, container, espaçamento).
- [x] Página renderiza em mobile, tablet e desktop.

---

### TASK-009 — Página de Cadastro (`/registro`) com validação de senha forte
**RF:** RF-003, RF-005  
**Depende de:** TASK-003, TASK-004  
**Prioridade:** Crítica  
**Complexidade:** M  
**Status:** Concluída (Issue #13, PR #38, merged em main)

**Critérios de aceite:**
- [x] Checklist visual mostra itens pendentes e atendidos em tempo real.
- [x] Botão "Criar conta" permanece desabilitado até todos os 5 critérios serem atendidos.
- [x] Exibe mensagem de confirmação de e-mail após cadastro (mock).

---

### TASK-010 — Página de Login (`/login`) com aviso de e-mail não confirmado
**RF:** RF-004, RF-006  
**Depende de:** TASK-003, TASK-004  
**Prioridade:** Alta  
**Complexidade:** M  
**Status:** Concluída (Issue #12, PR #40, merged em main)

Formulário: e-mail, senha.  
Se e-mail não confirmado: aviso claro e botão "Reenviar e-mail de confirmação".  
Link "Não tem conta? Cadastre-se".  
Redirecionamento para `/gerador` após login bem-sucedido (mock).

**Critérios de aceite:**
- Login funciona (mock).
- Aviso claro exibido quando e-mail não confirmado.
- Botão de reenvio de confirmação presente e funcional (mock).
- Redirecionamento pós-login para `/gerador`.

---

### TASK-011 — Página Gerador de Desculpas (`/gerador`) com dados mockados
**RF:** RF-008, RF-010  
**Depende de:** TASK-003, TASK-004, TASK-005, TASK-006  
**Prioridade:** Crítica  
**Complexidade:** M  
**Status:** Concluída (Issue #14, PR #41, merged em main)

Campo situação (textarea, máx. 500 caracteres, contador opcional).  
Seleção de Categoria: `Trabalho`, `Família`, `Amigos`.  
Seleção de Tom: `Engraçado`, `Sério`, `Triste`.  
Botão "Gerar desculpa" (primário, desabilitado com loading durante requisição mockada).  
Exibição da desculpa gerada como texto puro (sem `dangerouslySetInnerHTML`).  
Botão "Salvar desculpa" que vira "Salvo" após salvar (prevenção de duplicidade acidental).  
Estados visuais: normal, vazio, loading, erro. Em erro/429, exibe mensagem amigável mantendo texto da situação preenchido.

**Critérios de aceite:**
- Geração mockada com estados de loading e erro funcionais.
- Texto da situação preservado em caso de erro.
- Botão desabilitado durante loading.
- Botão "Salvar desculpa" altera para "Salvo" e impede duplicidade (mock).
- Renderiza estados: normal, vazio, loading, erro.

---

### TASK-012 — Página Minhas Desculpas (`/minhas-desculpas`) com tabela e dados mockados
**RF:** RF-012, RF-013, RF-014  
**Depende de:** TASK-003, TASK-004, TASK-005, TASK-006  
**Prioridade:** Crítica  
**Complexidade:** M  
**Status:** Concluída (Issue #9, PR #42, merged em main)

Tabela: `Situação`, `Categoria`, `Tom`, `Desculpa`, `Data`, `Ações`.  
Estado vazio amigável com CTA para `/gerador`.  
Ações por linha: cópia rápida e excluir (abre modal de confirmação).  
Cópia rápida dispara Toast (sucesso/erro) no canto superior direito.  
Exclusão com modal acessível (`Esc`, backdrop, foco gerenciado).  
Após confirmação: botão desabilitado durante requisição, registro removido, tabela atualizada, Toast de sucesso.

**Critérios de aceite:**
- Tabela renderiza dados mockados do usuário.
- Cópia rápida funciona com Toast de sucesso.
- Modal de exclusão é acessível (fecha com `Esc` e backdrop).
- Estado vazio exibe CTA para `/gerador`.

---

### TASK-013 — Acessibilidade visual (WCAG AA) e navegação por teclado
**RF:** RNF-005  
**Depende de:** TASK-004, TASK-011, TASK-012  
**Prioridade:** Alta  
**Complexidade:** M  
**Status:** Concluída (Issue #10, PR #44, merged em main)

Contraste mínimo 4.5:1 (texto normal) e 3:1 (texto grande).  
Labels visíveis em todos os campos (não depender apenas de placeholder).  
Áreas de toque mínimas 44×44px no mobile.  
Foco visível em elementos interativos (anel `--ds-primary`).  
Teclado navegável: Tab, Enter, Espaço, `Esc`.  
`aria-live` nos Toasts e modal de exclusão.  
Respeitar `prefers-reduced-motion` (desabilitar shimmer e animações pesadas).  
Cores não usadas como único meio de informação (ícones + texto).

**Critérios de aceite:**
- [x] Aplicação passa critérios de contraste WCAG AA.
- [x] Todos os elementos interativos têm foco visível.
- [x] Navegação por teclado funcional (Tab, Enter, Espaço, `Esc`).
- [x] Labels associadas programaticamente (`htmlFor`/`id`) com `aria-describedby` para erros.
- [x] `prefers-reduced-motion` desabilita shimmer/spin/pulse.
- [x] Corrigido anti-padrão `<a>` envolvendo `<button>` em Minhas Desculpas.

---

### TASK-014 — Responsividade (desktop, tablet, mobile)
**RF:** RNF-003  
**Depende de:** TASK-011, TASK-012  
**Prioridade:** Alta  
**Complexidade:** M  
**Status:** Concluída (Issue #11, PR #45, merged em main)

Layout adaptado para breakpoints `sm`/`md`/`lg`/`xl`.  
Tabela com rolagem horizontal (`overflow-x-auto`) em mobile quando colunas excederem largura.  
Modal de exclusão com adaptação visual em mobile (largura 90–95%).  
Navbar adaptada para mobile.

**Critérios de aceite:**
- Interface funcional e visualmente coerente em desktop, tablet e mobile.
- Tabela rola horizontalmente em mobile quando necessário.
- Modal ocupa 90–95% da largura em mobile.

---

**Quantidade de tarefas Onda 1: 14**

---

## ONDA 2 — Funcionalidades e Integrações

Objetivo: banco de dados, backend/APIs, autenticação real, segurança, substituição dos dados mockados pela lógica real nas telas já prontas, testes e documentação.

---

### TASK-015 — Banco de dados Supabase: tabela excuses + RLS
**RF:** RF-011, RF-012, HU-07  
**Depende de:** —  
**Prioridade:** Crítica  
**Complexidade:** M  
**Status:** Concluída (Issue #15, PR #46, merged em main)

Criar tabela `public.excuses` conforme PRD seção 6 (colunas, tipos, restrições CHECK).  
Ativar RLS com políticas: `SELECT`/`INSERT`/`DELETE` onde `auth.uid() = user_id`.  
Validar isolamento de dados (Usuário A não acessa registros do Usuário B).

**Critérios de aceite:**
- Tabela `public.excuses` criada com todas as colunas e restrições do PRD.
- RLS ativo com políticas SELECT/INSERT/DELETE restritas a `auth.uid() = user_id`.
- Isolamento de dados validado (HU-07).

---

### TASK-016 — Edge Function `generate-excuse` (Groq) com verify_jwt = true
**RF:** RF-009, RF-010  
**Depende de:** TASK-015  
**Prioridade:** Crítica  
**Complexidade:** G  
**Status:** Concluída (Issue #16, PR #48, merged em main)

Implantar Edge Function `generate-excuse` com `verify_jwt = true`.  
Validar token do usuário, separar *system prompt* e *user input* (mitigar prompt injection).  
Validar e limitar `situation` (máx. 500 caracteres) e valores de `category` e `tone`.  
Chamar modelo gratuito do Groq e retornar `{ excuse }`.  
Implementar rate limit básico por usuário.  
Configurar `GROQ_API_KEY` apenas nos *Secrets* do Supabase (nunca no frontend nem em commits).

**Critérios de aceite:**
- [x] Edge Function implementada em `supabase/functions/generate-excuse/index.ts`.
- [x] Retorna `{ excuse }` em português para payload válido.
- [x] `GROQ_API_KEY` existe apenas nos Secrets do Supabase (não versionada).
- [x] Rate limit básico por usuário implementado.

**Nota:** deploy da função e configuração do `GROQ_API_KEY` nos Secrets do Supabase pendentes de execução no painel do Supabase (ação de segurança, ponto de decisão #3 do TASKS.md).

---

### TASK-017 — Supabase Client + AuthContext
**RF:** RF-003 a RF-007  
**Depende de:** TASK-015  
**Prioridade:** Crítica  
**Complexidade:** M  
**Status:** Concluída (Issue #17, PR #47, merged em main)

Criar `src/lib/supabase.ts` (client browser).  
Criar `src/contexts/AuthContext.tsx` ouvindo `supabase.auth.onAuthStateChange`.  
Expor: `user`, `session`, `signUp`, `signIn`, `signOut`, `loading`, `resendConfirmationEmail`.  
Proteger rotas privadas (`/gerador`, `/minhas-desculpas`) redirecionando não autenticados para `/login`.  
Redirecionar autenticados de `/login` e `/registro` para `/gerador`.

**Critérios de aceite:**
- Estado de autenticação persistente entre recarregamentos.
- Rotas protegidas redirecionam visitantes não autenticados para `/login`.
- Usuários autenticados são redirecionados de `/login`/`/registro` para `/gerador`.

---

### TASK-018 — Autenticação: cadastro com confirmação de e-mail e reenvio
**RF:** RF-003, RF-004  
**Depende de:** TASK-017  
**Prioridade:** Crítica  
**Complexidade:** M  
**Status:** Concluída (Issue #18, PR #49, merged em main)

Cadastro via Supabase Auth com e-mail e senha, exigindo confirmação via link no e-mail.  
Botão "Reenviar e-mail de confirmação" funcional.  
Aviso claro quando usuário tenta login antes de confirmar o e-mail.

**Critérios de aceite:**
- Cadastro cria conta e envia e-mail de confirmação.
- Reenvio de e-mail de confirmação funciona.
- Login bloqueado com aviso claro quando e-mail não confirmado.

---

### TASK-019 — Login, logout e proteção de rotas
**RF:** RF-006  
**Depende de:** TASK-017  
**Prioridade:** Crítica  
**Complexidade:** M

Login com e-mail e senha.  
Logout funcional.  
Redirecionamento inteligente: rotas privadas para não autenticados; rotas de auth para autenticados.

**Critérios de aceite:**
- Login e logout funcionam com Supabase Auth.
- Redirecionamentos por estado de auth funcionam corretamente.

---

### TASK-020 — Substituir mocks do Gerador por lógica real (Edge Function)
**RF:** RF-008, RF-009, RF-010  
**Depende de:** TASK-011, TASK-016, TASK-017  
**Prioridade:** Crítica  
**Complexidade:** M

Conectar gerador à Edge Function `generate-excuse` enviando JWT e payload `{ situation, category, tone }`.  
Estados de loading (botão desabilitado com spinner) e erro (mensagem amigável, texto preservado).  
Erro/429 exibe mensagem amigável sem apagar texto digitado.

**Critérios de aceite:**
- Geração via IA real funciona e retorna desculpa em português.
- Botão desabilitado com loading durante requisição.
- Erro/429 exibe mensagem amigável e preserva texto da situação.

---

### TASK-021 — Substituir mocks de salvamento por lógica real (Supabase)
**RF:** RF-011  
**Depende de:** TASK-015, TASK-017  
**Prioridade:** Crítica  
**Complexidade:** M

Salvar desculpa gerada no banco `public.excuses` (INSERT com `user_id` do auth).  
Prevenção de duplicidade acidental na mesma geração (botão desabilitado/alterado para "Salvo" até nova geração).

**Critérios de aceite:**
- Desculpa persistida no Supabase com `user_id` correto.
- Botão "Salvar desculpa" desabilitado/alterado para "Salvo" após salvar.
- Duplicidade acidental prevenida na mesma geração.

---

### TASK-022 — Substituir mocks da tabela Minhas Desculpas por lógica real
**RF:** RF-012  
**Depende de:** TASK-015, TASK-017, TASK-012  
**Prioridade:** Crítica  
**Complexidade:** M

Carregar desculpas do usuário autenticado via Supabase (SELECT com RLS).  
Tabela exibe apenas registros do usuário logado.

**Critérios de aceite:**
- Tabela exibe registros reais do usuário autenticado.
- Dados exibidos: Situação, Categoria, Tom, Desculpa, Data, Ações.
- RLS filtra registros por `auth.uid() = user_id`.

---

### TASK-023 — Cópia rápida real com Toast (área de transferência)
**RF:** RF-013  
**Depende de:** TASK-005, TASK-017  
**Prioridade:** Alta  
**Complexidade:** P

Usar `navigator.clipboard.writeText` para copiar texto da desculpa (gerador e tabela).  
Disparar Toast de sucesso no canto superior direito; Toast de erro caso navegador bloqueie área de transferência.

**Critérios de aceite:**
- Texto copiado para área de transferência.
- Toast de sucesso exibido no canto superior direito.
- Toast de erro exibido em caso de falha do navegador.

---

### TASK-024 — Exclusão com modal de confirmação real (Supabase DELETE)
**RF:** RF-014  
**Depende de:** TASK-015, TASK-017, TASK-012  
**Prioridade:** Alta  
**Complexidade:** M

Modal acessível de confirmação (`Esc`, backdrop, foco gerenciado, `aria-modal="true"`).  
Ao confirmar: botão desabilitado durante requisição, DELETE via Supabase com RLS, tabela atualizada, Toast de sucesso.  
Ao cancelar ou `Esc`: modal fecha, item permanece, nenhum Toast de exclusão.

**Critérios de aceite:**
- Registro removido do Supabase após confirmação.
- Tabela atualizada automaticamente após exclusão.
- Modal fecha com `Esc` e clique no backdrop (cancelar).
- Toast de sucesso no canto superior direito após exclusão.

---

### TASK-025 — Segurança: rotação de chave, .gitignore, rate limit, prevenção de XSS
**RF:** RNF-004, PRD seção 7  
**Depende de:** TASK-016  
**Prioridade:** Crítica  
**Complexidade:** M

Chave `GROQ_API_KEY` rotacionada no painel do Groq e configurada apenas nos Secrets do Supabase.  
`.env` devidamente ignorado no `.gitignore`; nenhuma chave sensível no frontend ou commits.  
Prevenção de XSS: texto retornado pela IA renderizado exclusivamente como texto puro no React (nunca `dangerouslySetInnerHTML`).

**Critérios de aceite:**
- Nenhuma chave sensível no repositório (`.gitignore` ativo, `.env.example` sem segredos).
- `GROQ_API_KEY` apenas nos Secrets do Supabase.
- Renderização de texto da IA sem `dangerouslySetInnerHTML`.

---

### TASK-026 — Testes dos critérios de aceite (HU-01 a HU-07)
**RF:** HU-01 a HU-07  
**Depende de:** Todas as tarefas de Onda 1 e Onda 2  
**Prioridade:** Alta  
**Complexidade:** M

Testar manualmente cada critério de aceite:  
HU-01 cadastro com senha forte; HU-02 login antes de confirmar e-mail; HU-03 proteção de rotas privadas; HU-04 geração e falha da IA; HU-05 cópia rápida com feedback; HU-06 exclusão segura e cancelamento; HU-07 isolamento de dados (RLS).  
Incluir estados vazios, de erro e de carregamento.

**Critérios de aceite:**
- Todos os 7 critérios de aceite (HU-01 a HU-07) testados manualmente.
- Estados vazios, erro e carregamento validados.

---

### TASK-027 — Documentação e Definition of Done
**RF:** PRD seção 8  
**Depende de:** TASK-026  
**Prioridade:** Média  
**Complexidade:** P

Validar Definition of Done do PRD (todos RF-001 a RF-014 implementados, RLS ativo, Edge Function implantada, `.env` ignorado, interface responsiva e acessível).  
Atualizar README com instruções de setup, variáveis de ambiente e fluxo de deploy.

**Critérios de aceite:**
- Definition of Done do PRD completamente atendido.
- README atualizado com setup e variáveis de ambiente.

---

### TASK-028 — Testes automatizados e CI/CD
**RF:** HU-01 a HU-07, RF-001 a RF-014  
**Depende de:** TASK-027  
**Prioridade:** Alta  
**Complexidade:** M

Configurar Vitest + React Testing Library para testes de componentes e integração.  
Criar testes para: validação de senha forte, proteção de rotas, geração via Edge Function, cópia rápida, exclusão com modal, isolamento de dados (RLS).  
Configurar pipeline de CI/CD (build, lint, typecheck, testes) em ambiente de homologação.

**Critérios de aceite:**
- Pelo menos um teste automatizado por HU (HU-01 a HU-07).
- Pipeline CI/CD executando build, lint, typecheck e testes em cada push.
- Testes de integração crítica (rotas protegidas, Edge Function, RLS) passando.

---

**Quantidade de tarefas Onda 2: 14**  
**Quantidade total de tarefas: 28**

---

## Ordem sugerida de execução

| Ordem | Task | Dependências |
|:---|:---|:---|
| 1 | TASK-001 Setup Vite + React + TypeScript + Tailwind | — |
| 2 | TASK-002 Tokens de design e tema Tailwind | TASK-001 |
| 3 | TASK-003 Componentes base: Botão, Input, Select, Textarea | TASK-002 |
| 4 | TASK-004 Componentes base: Card, Badge, Modal, Tabela, Skeleton | TASK-003 |
| 5 | TASK-005 Sistema de Toasts | TASK-001 |
| 6 | TASK-006 Mocks de dados em `src/mocks/` | TASK-001 |
| 7 | TASK-007 Navbar dinâmica | TASK-003, TASK-004 |
| 8 | TASK-008 Página Home | TASK-006, TASK-007 |
| 9 | TASK-009 Página Cadastro | TASK-003, TASK-004 |
| 10 | TASK-010 Página Login | TASK-003, TASK-004 |
| 11 | TASK-011 Página Gerador (mock) | TASK-003, TASK-004, TASK-005, TASK-006 |
| 12 | TASK-012 Página Minhas Desculpas (mock) | TASK-003, TASK-004, TASK-005, TASK-006 |
| 13 | TASK-013 Acessibilidade visual (WCAG AA) | TASK-004, TASK-011, TASK-012 |
| 14 | TASK-014 Responsividade | TASK-011, TASK-012 |
| 15 | TASK-015 Banco de dados Supabase + RLS | — |
| 16 | TASK-016 Edge Function generate-excuse | TASK-015 |
| 17 | TASK-017 Supabase Client + AuthContext | TASK-015 |
| 18 | TASK-018 Cadastro com confirmação de e-mail | TASK-017 |
| 19 | TASK-019 Login, logout e proteção de rotas | TASK-017 |
| 20 | TASK-020 Gerador com lógica real (Edge Function) | TASK-011, TASK-016, TASK-017 |
| 21 | TASK-021 Salvamento real (Supabase) | TASK-015, TASK-017 |
| 22 | TASK-022 Tabela Minhas Desculpas com lógica real | TASK-015, TASK-017, TASK-012 |
| 23 | TASK-023 Cópia rápida real com Toast | TASK-005, TASK-017 |
| 24 | TASK-024 Exclusão com modal real | TASK-015, TASK-017, TASK-012 |
| 25 | TASK-025 Segurança (chave, .gitignore, XSS) | TASK-016 |
| 26 | TASK-026 Testes HU-01 a HU-07 | Todas as anteriores |
| 27 | TASK-027 Documentação e DoD | TASK-026 |
| 28 | TASK-028 Testes automatizados e CI/CD | TASK-027 |

> *TASK-015, TASK-016 e TASK-017 são independentes entre si em parte, mas TASK-016 e TASK-017 dependem de TASK-015. A ordem acima respeita todas as dependências declaradas.*

---

## Dependências críticas

- **TASK-001** é a raiz de toda a Onda 1 (sem ela, nada compila).
- **TASK-002** é necessária para todos os componentes visuais (tokens `--ds-*`).
- **TASK-015** é a raiz da Onda 2 (banco + RLS) e bloqueia Edge Function, AuthContext e todas as tarefas de substituição de mocks.
- **TASK-017** bloqueia cadastro, login, gerador real, salvamento real, tabela real, cópia e exclusão reais.
- **TASK-016** bloqueia TASK-020 (gerador com IA real).
- **TASK-026** depende de toda a Onda 1 e Onda 2; só pode rodar após tudo implementado.
- **TASK-028** depende de TASK-027; executa testes automatizados e CI/CD após a documentação.

---

## Pontos que precisam de decisão humana

1. **Biblioteca de Toasts:** definir se usará `sonner` ou `react-hot-toast` (TASK-005).
2. **Provedor de autenticação:** confirmar se será apenas Supabase Auth (e-mail/senha) ou se haverá login social futuro (PRD diz fora do escopo MVP, mas vale confirmar).
3. **Chave GROQ_API_KEY:** a chave compartilhada anteriormente deve ser revogada/rotacionada no painel do Groq e configurada apenas nos Secrets do Supabase (PRD seção 7, TASK-016/TASK-025) — ação obrigatória de segurança antes de qualquer deploy.
4. **Seleção de categoria/tom:** decidir se será `select` ou `radio` no formulário do gerador (TASK-011).
5. **Contador de caracteres:** definir se o textarea de situação terá contador visual de caracteres restantes (opcional, PRD apenas limita a 500).
6. **Deploy:** definir ambiente de deploy (Vercel, Netlify, etc.) e variáveis de ambiente de produção (não estão no escopo das tasks, mas são necessárias para rodar).

---

## GitHub Issues criadas

| TASK-ID | Issue | URL | Onda |
|:---|:---|:---|:---|
| TASK-001 | #29 | https://github.com/thamiressarges/desculpa-ai/issues/29 | ui-design |
| TASK-002 | #1 | https://github.com/thamiressarges/desculpa-ai/issues/1 | ui-design |
| TASK-003 | #2 | https://github.com/thamiressarges/desculpa-ai/issues/2 | ui-design |
| TASK-004 | #3 | https://github.com/thamiressarges/desculpa-ai/issues/3 | ui-design |
| TASK-005 | #4 | https://github.com/thamiressarges/desculpa-ai/issues/4 | ui-design |
| TASK-006 | #5 | https://github.com/thamiressarges/desculpa-ai/issues/5 | ui-design |
| TASK-007 | #6 | https://github.com/thamiressarges/desculpa-ai/issues/6 | ui-design |
| TASK-008 | #8 | https://github.com/thamiressarges/desculpa-ai/issues/8 | ui-design |
| TASK-009 | #13 | https://github.com/thamiressarges/desculpa-ai/issues/13 | ui-design |
| TASK-010 | #12 | https://github.com/thamiressarges/desculpa-ai/issues/12 | ui-design |
| TASK-011 | #14 | https://github.com/thamiressarges/desculpa-ai/issues/14 | ui-design |
| TASK-012 | #9 | https://github.com/thamiressarges/desculpa-ai/issues/9 | ui-design |
| TASK-013 | #10 | https://github.com/thamiressarges/desculpa-ai/issues/10 | ui-design |
| TASK-014 | #11 | https://github.com/thamiressarges/desculpa-ai/issues/11 | ui-design |
| TASK-015 | #15 | https://github.com/thamiressarges/desculpa-ai/issues/15 | funcionalidades |
| TASK-016 | #16 | https://github.com/thamiressarges/desculpa-ai/issues/16 | funcionalidades |
| TASK-017 | #17 | https://github.com/thamiressarges/desculpa-ai/issues/17 | funcionalidades |
| TASK-018 | #18 | https://github.com/thamiressarges/desculpa-ai/issues/18 | funcionalidades |
| TASK-019 | #19 | https://github.com/thamiressarges/desculpa-ai/issues/19 | funcionalidades |
| TASK-020 | #20 | https://github.com/thamiressarges/desculpa-ai/issues/20 | funcionalidades |
| TASK-021 | #21 | https://github.com/thamiressarges/desculpa-ai/issues/21 | funcionalidades |
| TASK-022 | #22 | https://github.com/thamiressarges/desculpa-ai/issues/22 | funcionalidades |
| TASK-023 | #23 | https://github.com/thamiressarges/desculpa-ai/issues/23 | funcionalidades |
| TASK-024 | #24 | https://github.com/thamiressarges/desculpa-ai/issues/24 | funcionalidades |
| TASK-025 | #25 | https://github.com/thamiressarges/desculpa-ai/issues/25 | funcionalidades |
| TASK-026 | #26 | https://github.com/thamiressarges/desculpa-ai/issues/26 | funcionalidades |
| TASK-027 | #27 | https://github.com/thamiressarges/desculpa-ai/issues/27 | funcionalidades |
| TASK-028 | #28 | https://github.com/thamiressarges/desculpa-ai/issues/28 | funcionalidades |

**Status:** 28 Issues criadas no GitHub (referenciando PRD.md, DESIGN_SYSTEM.md e TASKS.md). Aguardando autorização para iniciar o desenvolvimento.