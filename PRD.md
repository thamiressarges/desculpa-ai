# Product Requirements Document (PRD) — DesculpaAI

**Versão:** 1.2  
**Data:** 21 de dezembro de 2026  
**Status:** Revisado e aprovado para planejamento de design  
**Plataforma:** Web (SPA)

---

## 1. Visão Geral, Problema, Público-Alvo e Métricas de Sucesso

### 1.1 Visão Geral
O **DesculpaAI** é uma aplicação web projetada para gerar desculpas criativas, contextuais e convincentes utilizando Inteligência Artificial (API do Groq). Os usuários podem criar uma conta segura, descrever uma situação, escolher a **categoria** e o **tom** desejados, gerar uma resposta personalizada via backend serverless, salvar suas desculpas favoritas e gerenciá-las em um painel em formato de tabela com recursos de cópia rápida e exclusão segura.

### 1.2 Problema que Resolve
A falta de criatividade, tempo ou repertório no momento de responder a situações constrangedoras, atrasos, cancelamentos ou imprevistos do dia a dia.

### 1.3 Público-Alvo
Público geral (estudantes, profissionais, amigos e familiares) que busca uma ferramenta rápida, prática e personalizada para formular justificativas via web.

### 1.4 Métricas de Sucesso (KPIs)
| Métrica | Definição / Forma de Medição | Meta (MVP) |
| :--- | :--- | :--- |
| **Conversão de Cadastro** | % de visitantes da Home que concluem e confirmam a conta | > 15% |
| **Engajamento de Geração** | Média de desculpas geradas por usuário ativo/semana | ≥ 3 |
| **Retenção de Valor** | % de desculpas geradas que são copiadas ou salvas | > 40% |
| **Confiabilidade da IA** | Taxa de sucesso HTTP 200 da Edge Function `generate-excuse` | > 98% |
| **Latência de Geração** | Tempo médio de resposta da geração via Groq | < 3 segundos |

---

## 2. Escopo e Itens Fora do Escopo

### 2.1 Dentro do Escopo (MVP)
* Página inicial (**Home**) apresentando a proposta do projeto com CTA **"Começar"**.
* Autenticação via **Supabase Auth**: Cadastro com confirmação de e-mail, opção de reenvio do e-mail de confirmação, Login e Logout.
* Validação rigorosa de senha forte com feedback visual em tempo real no cadastro.
* Barra de navegação (**Navbar**) dinâmica que reflete o estado de autenticação do usuário.
* Página **Gerador de Desculpas** com campo de situação, seleção de **Categoria** (`Trabalho`, `Família`, `Amigos`) e **Tom** (`Engraçado`, `Sério`, `Triste`), integrada à API do Groq via **Supabase Edge Function** autenticada.
* Salvamento **manual** da desculpa gerada no banco de dados (Supabase), com prevenção de duplicidade acidental na mesma geração.
* Página **Minhas Desculpas** exibindo os registros salvos do usuário em formato de **tabela**.
* Ações na tabela: cópia rápida para a área de transferência e exclusão com modal de confirmação acessível.
* Notificações **Toast** no **canto superior direito** (duração de 3–4s, botão de fechar) para sucesso e erro em ações de cópia, salvamento, exclusão e autenticação.

### 2.2 Fora do Escopo (MVP)
* Aplicativos móveis nativos (iOS/Android).
* Compartilhamento direto para redes sociais (WhatsApp, Instagram, etc.).
* Monetização, assinaturas ou planos pagos.
* Edição manual de desculpas já salvas.
* Login social (Google, GitHub, etc.).
* Filtros avançados, busca ou paginação complexa na tabela.

---

## 3. Requisitos Funcionais (RF)

### Autenticação e Navegação
* **RF-001 (Home):** Exibir página inicial explicando o DesculpaAI com um botão de ação **"Começar"**.
* **RF-002 (Redirecionamento Inteligente na Home):** Ao clicar em "Começar", o usuário autenticado é direcionado para `/gerador`; o visitante não autenticado é direcionado para `/login`.
* **RF-003 (Cadastro com Confirmação de E-mail):** Permitir criar conta com e-mail e senha, exigindo confirmação via link no e-mail antes do primeiro acesso completo.
* **RF-004 (Reenvio de Confirmação):** Caso o usuário tente fazer login antes de confirmar o e-mail, exibir aviso claro e um botão para reenviar o e-mail de confirmação.
* **RF-005 (Validação de Senha Forte):** Exigir senha com no mínimo 8 caracteres, letra maiúscula, letra minúscula, número e caractere especial, com checklist visual dinâmico em tempo real.
* **RF-006 (Login, Logout e Proteção de Rotas):**
  * Rotas `/gerador` e `/minhas-desculpas` redirecionam visitantes não autenticados para `/login`.
  * Rotas `/login` e `/registro` redirecionam usuários já autenticados para `/gerador`.
* **RF-007 (Navbar Dinâmica):**
  * **Visitante:** Links para `Home`, `Login` e `Cadastro`.
  * **Autenticado:** Links para `Gerador de Desculpas` e `Minhas Desculpas`, exibição do **e-mail** do usuário e botão de **Logout**.

### Geração e Integração com IA
* **RF-008 (Formulário do Gerador):** Usuário autenticado informa a **situação** (máx. 500 caracteres), seleciona **Categoria** (`Trabalho`, `Família`, `Amigos`) e **Tom** (`Engraçado`, `Sério`, `Triste`) e clica em **"Gerar desculpa"**.
* **RF-009 (Integração Segura com Groq):** O frontend invoca a Supabase Edge Function `generate-excuse` enviando o JWT do usuário e o payload `{ situation, category, tone }`. A função valida o token, separa *system prompt* e entrada do usuário, chama um modelo gratuito do Groq e retorna `{ excuse }`.
* **RF-010 (Estados de Geração e Erro):** Enquanto a IA responde, o botão fica desabilitado com indicador de carregamento (*loading*). Em caso de erro ou limite excedido (`429`), exibir mensagem amigável mantendo o texto da situação preenchido.
* **RF-011 (Salvamento Manual):** Após a geração, o usuário pode clicar em **"Salvar desculpa"** para persistir o registro no Supabase. Após salvo, o botão é desabilitado/alterado para "Salvo" até que uma nova desculpa seja gerada, evitando duplicidade acidental.

### Gerenciamento de Desculpas
* **RF-012 (Tabela "Minhas Desculpas"):** Exibir os registros do usuário em tabela (`Situação`, `Categoria`, `Tom`, `Desculpa`, `Data`, `Ações`). Quando não houver registros, exibir estado vazio amigável com CTA para `/gerador`.
* **RF-013 (Cópia Rápida):** Permitir copiar o texto da desculpa tanto na tela do Gerador quanto em cada linha da tabela, disparando **Toast no canto superior direito** (sucesso ou erro caso o navegador bloqueie a área de transferência).
* **RF-014 (Exclusão com Modal de Confirmação):** Clicar em excluir abre um modal acessível de confirmação. Ao confirmar, o botão fica desabilitado durante a requisição, o registro é removido do Supabase, a tabela é atualizada e um **Toast no canto superior direito** confirma o sucesso (ou informa erro).

---

## 4. Requisitos Não Funcionais (RNF)

* **RNF-001 (Stack Tecnológica):** Frontend em **Vite + React + TypeScript + Tailwind CSS**.
* **RNF-002 (Backend-as-a-Service):** Autenticação, banco de dados PostgreSQL e Edge Functions no **Supabase**.
* **RNF-003 (Responsividade):** Interface adaptada para desktop, tablet e mobile (incluindo rolagem horizontal ou adaptação visual da tabela e modal).
* **RNF-004 (Segurança de Chaves):** A chave `GROQ_API_KEY` deve existir **apenas** nos *Secrets* da Edge Function no Supabase, nunca no bundle do frontend ou em commits no repositório.
* **RNF-005 (Acessibilidade):** Contraste adequado, labels em todos os campos, `aria-live` para os Toasts e modal de exclusão com suporte à tecla `Esc`, clique no backdrop para cancelar e foco gerenciado.
* **RNF-006 (Configuração de Toasts):** Todos os Toasts devem aparecer no canto superior direito (`top-right`), permanecer por 3–4 segundos e permitir fechamento manual.

---

## 5. Histórias de Usuário e Critérios de Aceite (Dado / Quando / Então)

* **HU-01 (Cadastro com Senha Forte)**
  * **Dado** que o visitante está em `/registro` e digita uma senha que não cumpre os 5 critérios, **Quando** observa o formulário, **Então** o checklist visual mostra os itens pendentes e o botão "Criar conta" permanece desabilitado.
* **HU-02 (Login antes da Confirmação de E-mail)**
  * **Dado** que o usuário se cadastrou mas não clicou no link de confirmação, **Quando** tenta fazer login, **Então** o sistema bloqueia o acesso, exibe aviso claro e disponibiliza o botão "Reenviar e-mail de confirmação".
* **HU-03 (Proteção de Rotas Privadas)**
  * **Dado** que o usuário não está autenticado, **Quando** tenta acessar `/gerador` ou `/minhas-desculpas` diretamente, **Então** é redirecionado automaticamente para `/login`.
* **HU-04 (Geração Personalizada e Falha da IA)**
  * **Dado** que o usuário autenticado preencheu situação, categoria e tom, **Quando** clica em "Gerar desculpa", **Então** a Edge Function retorna a desculpa em português; **e caso** a API retorne erro/429, exibe mensagem amigável sem apagar o texto digitado.
* **HU-05 (Cópia Rápida com Feedback)**
  * **Dado** que existe uma desculpa gerada ou listada na tabela, **Quando** o usuário clica em "Copiar", **Então** o texto vai para a área de transferência e um Toast de sucesso aparece no canto superior direito (ou Toast de erro em caso de falha).
* **HU-06 (Exclusão Segura e Cancelamento)**
  * **Dado** que o usuário clica em "Excluir" em uma linha da tabela, **Quando** clica em "Cancelar" ou pressiona `Esc` no modal, **Então** o modal fecha, o item permanece na tabela e nenhum Toast de exclusão é exibido; **Quando** clica em "Confirmar", **Então** o item é removido do Supabase, a tabela atualiza e um Toast de sucesso aparece no canto superior direito.
* **HU-07 (Isolamento de Dados)**
  * **Dado** que existem registros de dois usuários diferentes na tabela `excuses`, **Quando** o Usuário A consulta ou tenta deletar um registro do Usuário B, **Então** o RLS do Supabase bloqueia a operação.

---

## 6. Modelo de Dados (Supabase)

Tabela: `public.excuses`

| Coluna | Tipo | Restrições |
| :--- | :--- | :--- |
| `id` | `uuid` | `PRIMARY KEY`, `DEFAULT gen_random_uuid()` |
| `user_id` | `uuid` | `NOT NULL`, `REFERENCES auth.users(id) ON DELETE CASCADE` |
| `situation` | `text` | `NOT NULL`, `CHECK (char_length(situation) <= 500)` |
| `category` | `text` | `NOT NULL`, `CHECK (category IN ('Trabalho', 'Família', 'Amigos'))` |
| `tone` | `text` | `NOT NULL`, `CHECK (tone IN ('Engraçado', 'Sério', 'Triste'))` |
| `excuse_text` | `text` | `NOT NULL` |
| `created_at` | `timestamptz` | `NOT NULL`, `DEFAULT now()` |

**Políticas de Segurança (RLS obrigatório):**
* `SELECT`: `auth.uid() = user_id`
* `INSERT`: `auth.uid() = user_id`
* `DELETE`: `auth.uid() = user_id`

---

## 7. Segurança, Privacidade e Arquitetura Sugerida

> **⚠️ Ação Obrigatória de Segurança:** A chave da API do Groq compartilhada anteriormente deve ser **revogada/rotacionada** no painel do Groq. A nova chave deve ser configurada exclusivamente nos *Secrets* do Supabase (`GROQ_API_KEY`) e nunca versionada em arquivos `.env` no Git.

* **Edge Function (`generate-excuse`):**
  * Exigir `verify_jwt = true`.
  * Validar e limitar o tamanho de `situation` (máx. 500 caracteres) e os valores permitidos de `category` e `tone`.
  * Separar rigorosamente *system prompt* e *user input* para mitigar *prompt injection*.
  * Implementar *rate limit* básico por usuário para proteger a cota gratuita do Groq.
* **Prevenção de XSS:** Renderizar o texto retornado pela IA exclusivamente como texto puro no React (nunca usar `dangerouslySetInnerHTML`).
* **Frontend:** React + Vite + TypeScript + Tailwind CSS, `react-router-dom` para rotas protegidas, `AuthContext` ouvindo `supabase.auth.onAuthStateChange` e biblioteca de Toasts (`sonner` ou `react-hot-toast`) configurada em `top-right`.

---

## 8. Critérios de Conclusão (Definition of Done)

* [ ] Todos os requisitos funcionais (`RF-001` a `RF-014`) implementados e validados.
* [ ] Critérios de aceite (`HU-01` a `HU-07`) testados manualmente, incluindo estados vazios, de erro e carregamento.
* [ ] Políticas RLS ativas e validadas na tabela `public.excuses`.
* [ ] Edge Function `generate-excuse` implantada com `verify_jwt = true` e nova `GROQ_API_KEY` rotacionada.
* [ ] Arquivo `.env` devidamente ignorado no `.gitignore` e sem chaves sensíveis no frontend.
* [ ] Interface responsiva e acessível em desktop e mobile.