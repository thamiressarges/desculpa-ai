-- Migração: cria tabela public.excuses com RLS (TASK-015, Issue #15)
-- Base: PRD.md seção 6 (Modelo de Dados)

-- Tabela public.excuses
CREATE TABLE public.excuses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  situation text NOT NULL CHECK (char_length(situation) <= 500),
  category text NOT NULL CHECK (category IN ('Trabalho', 'Família', 'Amigos')),
  tone text NOT NULL CHECK (tone IN ('Engraçado', 'Sério', 'Triste')),
  excuse_text text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Comentários de documentação das colunas
COMMENT ON TABLE public.excuses IS 'Registros de desculpas salvas pelos usuários.';
COMMENT ON COLUMN public.excuses.id IS 'Identificador único da desculpa.';
COMMENT ON COLUMN public.excuses.user_id IS 'ID do usuário proprietário (auth.users).';
COMMENT ON COLUMN public.excuses.situation IS 'Situação descrita pelo usuário (máx. 500 caracteres).';
COMMENT ON COLUMN public.excuses.category IS 'Categoria da desculpa: Trabalho, Família ou Amigos.';
COMMENT ON COLUMN public.excuses.tone IS 'Tom da desculpa: Engraçado, Sério ou Triste.';
COMMENT ON COLUMN public.excuses.excuse_text IS 'Texto da desculpa gerada.';
COMMENT ON COLUMN public.excuses.created_at IS 'Timestamp de criação do registro.');

-- Ativar Row Level Security
ALTER TABLE public.excuses ENABLE ROW LEVEL SECURITY;

-- Política SELECT: usuário só enxerga suas próprias desculpas
CREATE POLICY "Usuário pode selecionar suas próprias desculpas"
ON public.excuses
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

-- Política INSERT: usuário só insere desculpas vinculadas a si mesmo
CREATE POLICY "Usuário pode inserir suas próprias desculpas"
ON public.excuses
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

-- Política DELETE: usuário só exclui suas próprias desculpas
CREATE POLICY "Usuário pode excluir suas próprias desculpas"
ON public.excuses
FOR DELETE
TO authenticated
USING (auth.uid() = user_id);
