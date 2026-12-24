# CHECKLIST.md — DesculpaAI

Checklist de implementação baseado em PRD.md (v1.2), DESIGN_SYSTEM.md (v1.0) e TASKS.md (v1.0).
Todos os itens iniciam não marcados (`- [ ]`). Vinculados às TASKs do TASKS.md sempre que aplicável.
Nenhum item deve ser marcado como concluído antes de evidência verificável.

---

## 1. Planejamento e documentação (PRD.md e DESIGN_SYSTEM.md)

- [ ] Ler e validar PRD.md (visão geral, escopo, RF-001 a RF-014, RNF-001 a RNF-006, HU-01 a HU-07, modelo de dados, Definition of Done)
- [ ] Ler e validar DESIGN_SYSTEM.md (identidade visual, paleta de cores, tipografia, espaçamento, componentes base, acessibilidade)
- [ ] Aprovar DESIGN_SYSTEM.md antes de iniciar implementação visual
- [ ] Revisar TASKS.md e ordem sugerida de execução (27 tarefas divididas em Onda 1 e Onda 2)
- [ ] Registrar pontos que precisam de decisão humana (biblioteca de toasts, provedor de auth, rotação de GROQ_API_KEY, select vs radio, contador de caracteres, deploy)

---

## 2. Configuração do ambiente e repositório

- [x] TASK-001 — Criar projeto Vite + React + TypeScript (`npm create vite@latest desculpa-ai -- --template react-ts`)
- [x] TASK-001 — Instalar dependências: react-router-dom, lucide-react, sonner, clsx, tailwind-merge
- [x] TASK-001 — Configurar Tailwind CSS (PostCSS, tailwind.config.js)
- [x] TASK-001 — Configurar tsconfig.json (modo estrito, noUncheckedIndexedAccess)
- [x] TASK-001 — Adicionar .gitignore ignorando .env, .env.local, node_modules, dist
- [x] TASK-001 — Criar .env.example com VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY (sem segredos reais)
- [x] Verificar `npm run dev` rodando em localhost sem erros
- [x] Verificar `npm run build` concluído com sucesso
- [x] Verificar TypeScript compila sem erros (`tsc --noEmit`)

---

## 3. Onda 1 — Tokens, componentes base e telas com mocks (UI/UX)

### Tokens de design
- [x] TASK-002 — Criar src/styles/design-tokens.css com variáveis --ds-* (cores, tipografia, espaçamento, border-radius, sombras) para modos light e dark
- [x] TASK-002 — Mapear theme.extend.colors do Tailwind para os tokens
- [x] TASK-002 — Registrar fonte Inter (Google Fonts ou fontsource)
- [x] TASK-002 — Verificar classes Tailwind (bg-primary, text-primary, border-border, etc.) resolvendo para tokens --ds-*
- [x] TASK-002 — Modo escuro ativado via classe dark do Tailwind

### Componentes base
- [x] TASK-003 — Botão: tamanhos sm/md/lg, estados default/hover/active/focus/disabled/loading, variantes primary/secondary/ghost/danger/loading
- [x] TASK-003 — Input e Select: estados default/focus/error/disabled
- [x] TASK-003 — Textarea: redimensionável apenas verticalmente
- [x] TASK-004 — Card, Badge (variantes semânticas), Modal acessível (aria-modal, role=dialog, fecha com Esc/backdrop, foco gerenciado, aria-labelledby)
- [x] TASK-004 — Tabela (células, zebra striping, hover de linha, estado vazio)
- [x] TASK-004 — Skeleton (shimmer animado 1.5s, infinite, ease-in-out)

### Sistema de Toasts e mocks
- [x] TASK-005 — Configurar toasts (sonner ou react-hot-toast) em top-right, duração 3–4s, botão de fechar, aria-live="polite"
- [x] TASK-006 — Criar mocks em src/mocks/ (excuses.ts, categories.ts, tones.ts, users.ts) tipados com TypeScript
- [x] TASK-006 — Mocks com ≥ 5 desculpas por usuário, category/tone restritos aos valores do PRD

### Telas com mocks
- [x] TASK-007 — Navbar dinâmica (visitante: Home/Login/Cadastro; autenticado: Gerador/Minhas Desculpas/e-mail/Logout) — Issue #6, PR #36, merged em main
- [x] TASK-008 — Página Home (/) com CTA "Começar" e redirecionamento inteligente (auth → /gerador; visitante → /login) — Issue #8, PR #37, merged em main
- [x] TASK-009 — Página Cadastro (/registro) com validação de senha forte (5 critérios em tempo real) — Issue #13, PR #38, merged em main
- [x] TASK-010 — Página Login (/login) com aviso de e-mail não confirmado e botão de reenvio
- [x] TASK-011 — Página Gerador (/gerador) com dados mockados (situação ≤500 chars, categoria, tom, loading, erro, salvar/salvo) — Issue #14, PR #41, merged em main
- [x] TASK-012 — Página Minhas Desculpas (/minhas-desculpas) com tabela, cópia, exclusão com modal e estado vazio — Issue #9, PR #42, merged em main

---

## 4. Onda 1 — Aprovação visual, responsividade e acessibilidade

- [x] TASK-013 — Acessibilidade visual (WCAG AA): contraste 4.5:1 normal / 3:1 grande, labels visíveis, toque 44×44px, foco visível, teclado (Tab/Enter/Espaço/Esc), aria-live em toasts, prefers-reduced-motion, ícones + texto
- [x] TASK-014 — Responsividade: breakpoints sm/md/lg/xl, tabela com rolagem horizontal em mobile, modal 90–95% largura mobile, navbar mobile
- [ ] Revisar conformidade com DESIGN_SYSTEM (cores, tipografia, espaçamento, border-radius, sombras)
- [ ] Aprovação visual do DESIGN_SYSTEM (status: aguardando validação do produto)

---

## 5. Onda 2 — Banco de dados, migrações e backend/APIs

- [x] TASK-015 — Criar tabela public.excuses conforme PRD seção 6 (colunas, tipos, restrições CHECK)
- [x] TASK-015 — Ativar RLS com políticas SELECT/INSERT/DELETE onde auth.uid() = user_id
- [ ] TASK-015 — Validar isolamento de dados (HU-07: Usuário A não acessa registros do Usuário B) — migração pronta; validação ao vivo requer projeto Supabase ativo
- [x] TASK-016 — Implantar Edge Function generate-excuse com verify_jwt = true
- [x] TASK-016 — Validar token do usuário, separar system prompt e user input (mitigar prompt injection)
- [x] TASK-016 — Validar e limitar situation (máx. 500 chars) e valores de category e tone
- [x] TASK-016 — Chamar modelo gratuito do Groq e retornar { excuse }
- [ ] TASK-016 — Implementar rate limit básico por usuário (implementado no código; validação ao vivo requer projeto Supabase ativo)
- [ ] TASK-016 — Configurar GROQ_API_KEY apenas nos Secrets do Supabase (nunca no frontend nem em commits) — depende de ação no painel do Supabase

---

## 6. Onda 2 — Autenticação, autorização e segurança

- [x] TASK-017 — Criar src/lib/supabase.ts (client browser)
- [x] TASK-017 — Criar src/contexts/AuthContext.tsx ouvindo supabase.auth.onAuthStateChange
- [x] TASK-017 — Expor user, session, signUp, signIn, signOut, loading, resendConfirmationEmail
- [x] TASK-017 — Proteger rotas privadas (/gerador, /minhas-desculpas) redirecionando não autenticados para /login
- [x] TASK-017 — Redirecionar autenticados de /login e /registro para /gerador
- [x] TASK-018 — Cadastro com confirmação de e-mail e reenvio (Supabase Auth)
- [ ] TASK-019 — Login, logout e proteção de rotas
- [ ] TASK-025 — Rotação de chave GROQ_API_KEY (revogar/rotacionar no painel do Groq)
- [ ] TASK-025 — .env ignorado no .gitignore; nenhuma chave sensível no frontend ou commits
- [ ] TASK-025 — Prevenção de XSS: texto da IA renderizado como texto puro (sem dangerouslySetInnerHTML)
- [ ] Verificar RF-003 a RF-007 (autenticação e navegação)
- [ ] Verificar RNF-004 (segurança de chaves)

---

## 7. Onda 2 — Integração do frontend (substituição dos mocks pela lógica real)

- [ ] TASK-020 — Conectar gerador à Edge Function generate-excuse (JWT + payload { situation, category, tone }), loading e erro
- [ ] TASK-021 — Salvar desculpa no banco public.excuses (INSERT com user_id), prevenção de duplicidade (salvo)
- [ ] TASK-022 — Carregar desculpas do usuário autenticado via Supabase (SELECT com RLS), tabela exibe apenas registros do usuário
- [ ] TASK-023 — Cópia rápida real com navigator.clipboard.writeText e Toast (sucesso/erro)
- [ ] TASK-024 — Exclusão com modal de confirmação real (Supabase DELETE com RLS, tabela atualizada, Toast)
- [ ] Verificar RF-008 a RF-014 (geração, salvamento, cópia, exclusão)

---

## 8. Testes automatizados, manuais e CI/CD

- [ ] TASK-026 — Testar HU-01: cadastro com senha forte
- [ ] TASK-026 — Testar HU-02: login antes de confirmar e-mail
- [ ] TASK-026 — Testar HU-03: proteção de rotas privadas
- [ ] TASK-026 — Testar HU-04: geração e falha da IA (erro/429, texto preservado)
- [ ] TASK-026 — Testar HU-05: cópia rápida com feedback (Toast)
- [ ] TASK-026 — Testar HU-06: exclusão segura e cancelamento (Esc/backdrop)
- [ ] TASK-026 — Testar HU-07: isolamento de dados (RLS)
- [ ] TASK-028 — Configurar Vitest + React Testing Library
- [ ] TASK-028 — Criar testes automatizados para HU-01 a HU-07
- [ ] TASK-028 — Configurar pipeline de CI/CD (build, lint, typecheck, testes)
- [ ] TASK-028 — Executar testes de integração crítica (rotas protegidas, Edge Function, RLS)
- [ ] Validar estados vazios, de erro e de carregamento em todas as telas

---

## 9. Preparação para release e validação final

- [ ] TASK-027 — Validar Definition of Done do PRD (todos RF-001 a RF-014 implementados)
- [ ] TASK-027 — Confirmar RLS ativo na tabela public.excuses
- [ ] TASK-027 — Confirmar Edge Function generate-excuse implantada com verify_jwt = true e GROQ_API_KEY rotacionada
- [ ] TASK-027 — Confirmar .env ignorado no .gitignore e sem chaves sensíveis no frontend
- [ ] TASK-027 — Confirmar interface responsiva e acessível em desktop e mobile
- [ ] TASK-027 — Atualizar README com instruções de setup, variáveis de ambiente e fluxo de deploy
- [ ] Revisar critérios de conclusão (PRD seção 8) completamente atendidos
- [ ] Validação final em ambiente de homologação/produção
- [ ] Aprovação para release
