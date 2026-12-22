# DesculpaAI

DesculpaAI é uma aplicação web (SPA) para gerar desculpas criativas, contextuais e convincentes utilizando Inteligência Artificial (API do Groq) e Supabase. Os usuários podem criar uma conta segura, descrever uma situação, escolher a categoria e o tom desejados, gerar uma resposta personalizada via backend serverless, salvar as desculpas favoritas e gerenciá-las em um painel em formato de tabela com recursos de cópia rápida e exclusão segura.

## Stack

- **Frontend:** Vite + React + TypeScript + Tailwind CSS
- **Backend-as-a-Service:** Supabase (Auth, PostgreSQL, Edge Functions)
- **IA:** Groq (a chave `GROQ_API_KEY` fica apenas nos Secrets da Edge Function, nunca no repositório)

## Segurança

A chave `GROQ_API_KEY` deve existir apenas nos Secrets da Edge Function no Supabase, nunca no bundle do frontend nem em commits no repositório. Arquivos `.env` reais, chaves e tokens são ignorados pelo `.gitignore`.

## Licença

MIT
