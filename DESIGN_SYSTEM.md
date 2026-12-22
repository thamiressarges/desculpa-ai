# DESIGN_SYSTEM — DesculpaAI

**Versão:** 1.0  
**Status:** Documento de identidade visual e sistema de design  
**Plataforma:** Web (SPA) — Vite + React + TypeScript + Tailwind CSS  
**Aprovação:** Pendente (aguardando validação do produto)

---

## 1. Identidade e Tom Visual

### 1.1 Nome da marca
**DesculpaAI** — gerador de desculpas criativas, contextuais e convincentes via IA (Groq / Supabase).

### 1.2 Estilo geral
- **Minimalista e leve:** interface limpa, espaçamento generoso, poucos elementos competindo por atenção.
- **Moderno e confiante:** visual alinhado a produtos de IA contemporâneos (referências: Perplexity, Linear, Notion), com tons sóbrios e um ponto de cor vibrante para ações primárias.
- **Amigável, sem ser infantil:** o tom da marca é acolhedor e descontraído (adequado ao tema "desculpas"), mas transmite seriedade e confiança no serviço.

### 1.3 Referências visuais
- Interfaces de IA generativa (caixa de texto central, botão de ação proeminente, feedback imediato).
- Design systems baseados em utilitários (Tailwind) com variáveis CSS para tokens.

### 1.4 Princípios de UX
1. **Clareza acima de tudo:** cada ação tem um rótulo visível e um estado claro (idle, loading, success, error, disabled).
2. **Feedback imediato:** toasts no canto superior direito, estados de carregamento nos botões, mensagens de erro amigáveis que preservam o preenchimento do formulário.
3. **Responsividade mobile-first:** interface adaptada para desktop, tablet e mobile.
4. **Acessibilidade:** contraste WCAG AA, labels em todos os campos, áreas de toque ≥ 44×44 px, foco gerenciado em modais.
5. **Consistência:** uso de tokens de design (cores, espaçamento, tipografia) em vez de valores arbitrários.

---

## 2. Paleta de Cores

O sistema utiliza **modo claro (light)** como padrão e **modo escuro (dark)** como variante suportada via classe `dark` do Tailwind. Todas as cores são definidas como variáveis CSS (`--ds-*`) e mapeadas para o `theme.extend.colors` do Tailwind.

### 2.1 Cores primária
| Token | Light (HEX) | Dark (HEX) | Uso |
| :--- | :--- | :--- | :--- |
| `--ds-primary` | `#6366F1` | `#818CF8` | Botões primários, links ativos, destaques principais |
| `--ds-primary-hover` | `#4F46E5` | `#6366F1` | Estado hover do primário |
| `--ds-primary-active` | `#4338CA` | `#4F46E5` | Estado active/foco do primário |
| `--ds-primary-disabled` | `#C7C2FE` | `#4338CA` (30% opacidade) | Botão primário desabilitado |

### 2.2 Cores secundária
| Token | Light (HEX) | Dark (HEX) | Uso |
| :--- | :--- | :--- | :--- |
| `--ds-secondary` | `#64748B` | `#94A3B8` | Texto secundário, ícones secundários, bordas suaves |
| `--ds-secondary-hover` | `#475569` | `#64748B` | Hover de elementos secundários |
| `--ds-secondary-active` | `#334155` | `#475569` | Active de elementos secundários |

### 2.3 Cores de destaque (accent)
| Token | Light (HEX) | Dark (HEX) | Uso |
| :--- | :--- | :--- | :--- |
| `--ds-accent` | `#F59E0B` | `#FBBF24` | Destaques, badges de atenção, seletores de categoria |
| `--ds-accent-hover` | `#D97706` | `#F59E0B` | Hover do destaque |
| `--ds-accent-active` | `#B45309` | `#D97706` | Active do destaque |

### 2.4 Cores neutras
| Token | Light (HEX) | Dark (HEX) | Uso |
| :--- | :--- | :--- | :--- |
| `--ds-background` | `#FFFFFF` | `#0F172A` | Fundo principal da aplicação |
| `--ds-background-secondary` | `#F8FAFC` | `#1E293B` | Fundo de seções/cards sobrepostos |
| `--ds-card` | `#FFFFFF` | `#1E293B` | Fundo de cards |
| `--ds-border` | `#E2E8F0` | `#334155` | Bordas de inputs, cards, divisórias |
| `--ds-border-hover` | `#CBD5E1` | `#475569` | Bordas em foco/hover |
| `--ds-text-primary` | `#0F172A` | `#F8FAFC` | Texto principal (títulos, labels) |
| `--ds-text-secondary` | `#475569` | `#CBD5E1` | Texto secundário, descrições |
| `--ds-text-muted` | `#94A3B8` | `#64748B` | Texto muted, placeholders, legendas |
| `--ds-text-inverse` | `#FFFFFF` | `#0F172A` | Texto sobre fundos escuros/primários |

### 2.5 Cores semânticas
| Token | Light (HEX) | Dark (HEX) | Uso |
| :--- | :--- | :--- | :--- |
| `--ds-success` | `#10B981` | `#34D399` | Mensagens de sucesso, toasts de sucesso, ícones de confirmação |
| `--ds-success-hover` | `#059669` | `#10B981` | Hover de elementos de sucesso |
| `--ds-error` | `#EF4444` | `#F87171` | Mensagens de erro, toasts de erro, botões destrutivos |
| `--ds-error-hover` | `#DC2626` | `#EF4444` | Hover de elementos de erro |
| `--ds-warning` | `#F59E0B` | `#FBBF24` | Alertas, avisos, estados de atenção |
| `--ds-info` | `#3B82F6` | `#60A5FA` | Informações gerais, tooltips, badges informativos |

### 2.6 Mapeamento Tailwind (exemplo)
```js
// tailwind.config.js
theme: {
  extend: {
    colors: {
      primary: { DEFAULT: 'rgb(var(--ds-primary) / <alpha-value>)', ... },
      // ... demais tokens
    },
  },
},
```

---

## 3. Tipografia

### 3.1 Família de fontes
- **Principal:** `Inter` (sans-serif) — carregada via Google Fonts ou fontsource.
- **Fallback:** `ui-sans-serif`, `system-ui`, `-apple-system`, `BlinkMacSystemFont`, `Segoe UI`, `Roboto`, `Helvetica Neue`, `Arial`, `sans-serif`.
- **Monoespaçada (códigos/cópia):** `ui-monospace`, `SFMono-Regular`, `Menlo`, `Monaco`, `Consolas`, `monospace`.

### 3.2 Escala tipográfica
| Token | Tamanho | Line-height | Peso | Uso |
| :--- | :--- | :--- | :--- | :--- |
| `--ds-text-h1` | 2.25rem (36px) | 1.2 | 700 | Títulos de página (Home, Gerador, Minhas Desculpas) |
| `--ds-text-h2` | 1.875rem (30px) | 1.25 | 700 | Títulos de seção |
| `--ds-text-h3` | 1.5rem (24px) | 1.33 | 600 | Subtítulos de card/modal |
| `--ds-text-h4` | 1.25rem (20px) | 1.4 | 600 | Labels de destaque, cabeçalhos de tabela |
| `--ds-text-body` | 1rem (16px) | 1.5 | 400 | Texto corrido, parágrafos |
| `--ds-text-body-sm` | 0.875rem (14px) | 1.5 | 400 | Texto secundário, descrições curtas |
| `--ds-text-caption` | 0.75rem (12px) | 1.4 | 400 | Legendas, timestamps, rótulos pequenos |
| `--ds-text-overline` | 0.75rem (12px) | 1.5 | 600 | Categorias, tags, rótulos de status |

### 3.3 Pesos disponíveis
`400` (regular), `500` (medium), `600` (semibold), `700` (bold).

### 3.4 Alinhamento
- Títulos: esquerdo (desktop/mobile).
- Texto corrido: esquerdo, nunca justificado.
- Números e datas: alinhamento à direita apenas em colunas de tabela quando aplicável.

---

## 4. Espaçamento, Bordas e Elevação

### 4.1 Grid base
- Unidade base: **4px**.
- Escala de espaçamento derivada: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96 px.
- Todas as margens e preenchimentos devem utilizar tokens do Tailwind (`p-2`, `p-4`, `gap-2`, `mb-4`, etc.) que correspondem a múltiplos de 4px.

### 4.2 Border-radius
| Token | Valor | Uso |
| :--- | :--- | :--- |
| `--ds-radius-none` | 0px | Divisórias, elementos retos |
| `--ds-radius-sm` | 4px | Inputs pequenos, badges, tabelas compactas |
| `--ds-radius-md` | 8px | Botões padrão, inputs, cards, modais |
| `--ds-radius-lg` | 12px | Cards grandes, containers principais |
| `--ds-radius-xl` | 16px | Modais de destaque, seções de destaque |
| `--ds-radius-full` | 9999px | Avatares, toggles, pílulas, botões redondos |

### 4.3 Sombra / elevação
| Token | Valor (box-shadow) | Uso |
| :--- | :--- | :--- |
| `--ds-shadow-xs` | 0 1px 2px 0 rgb(0 0 0 / 0.05) | Elementos sutis, inputs em foco |
| `--ds-shadow-sm` | 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1) | Cards, badges, tabelas |
| `--ds-shadow-md` | 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1) | Dropdowns, modais, navbar fixa |
| `--ds-shadow-lg` | 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1) | Modais sobrepostos, painéis elevados |
| `--ds-shadow-none` | none | Estados desabilitados ou planos |

No modo escuro, as sombras usam opacidade reduzida para não poluir visualmente.

---

## 5. Biblioteca de Ícones

### 5.1 Biblioteca
**Lucide React** (`lucide-react`).  
Justificativa: amplamente usada com Tailwind + React, ícones consistentes, stroke ajustável, árvore enxuta e tree-shakeable.

### 5.2 Tamanhos padrão (px)
| Token | Tamanho | Uso |
| :--- | :--- | :--- |
| `--ds-icon-xs` | 16px | Badges, inputs com ícone interno, tabelas compactas |
| `--ds-icon-sm` | 20px | Botões ícone-only, navegação mobile |
| `--ds-icon-md` | 24px | Padrão de botões, navbar, actions de tabela |
| `--ds-icon-lg` | 32px | Estados vazios, toasts, destaques visuais |

### 5.3 Stroke-width
- Padrão: `1.5` (equivalente a `stroke-width="1.5"` no SVG).
- Quando necessário maior destaque: `2`.

### 5.4 Convenções
- Todos os ícones recebem `aria-hidden="true"` quando decorativos.
- Ícones funcionais (ex.: copiar, excluir, fechar modal) possuem `aria-label` descritivo no elemento pai.
- Cores dos ícones seguem os tokens `--ds-text-secondary` (padrão) e `--ds-text-primary` (ativo/hover).

---

## 6. Especificação de Componentes Base

Todos os componentes utilizam tamanhos `sm`, `md`, `lg`. Estados: `default`, `hover`, `active`, `focus`, `disabled`, `loading`.

### 6.1 Botões
| Propriedade | sm | md | lg |
| :--- | :--- | :--- | :--- |
| Altura | 32px | 40px | 48px |
| Padding horizontal | 12px | 16px | 20px |
| Padding vertical | 6px | 10px | 14px |
| Font-size | 14px | 16px | 18px |
| Peso | 500 | 500 | 600 |
| Border-radius | 6px | 8px | 10px |
| Ícone | 16px | 20px | 24px |

**Variantes:**
- `primary`: bg primário, texto branco, hover `--ds-primary-hover`, disabled `--ds-primary-disabled`.
- `secondary`: bg secundário/surface, texto primário, hover `--ds-secondary-hover`.
- `ghost`: fundo transparente, texto secundário, hover surface sutil.
- `danger`: bg erro, texto branco, hover `--ds-error-hover`.
- `loading`: desabilitado, opacidade 0.7, spinner central (ícone de 16–20px).

### 6.2 Inputs
| Propriedade | sm | md | lg |
| :--- | :--- | :--- | :--- |
| Altura | 36px | 44px | 52px |
| Padding horizontal | 12px | 14px | 16px |
| Padding vertical | 8px | 10px | 12px |
| Font-size | 14px | 16px | 18px |
| Border-radius | 6px | 8px | 10px |
| Border | 1px `--ds-border` |

**Estados:**
- `default`: border `--ds-border`, bg `--ds-background`.
- `focus`: border `--ds-primary`, ring `--ds-primary` (opacidade 0.2), outline none.
- `error`: border `--ds-error`, ring `--ds-error` (opacidade 0.2).
- `disabled`: bg `--ds-background-secondary`, border `--ds-border`, texto `--ds-text-muted`, cursor não permitido.
- `loading` (ínterno): spinner ao lado direito do input.

### 6.3 Selects
Mesmas medidas dos inputs. Indicador de seta (chevron down) à direita, cor `--ds-text-muted`. Opções do dropdown com `--ds-shadow-md`, border `--ds-border`, hover bg `--ds-background-secondary`.

### 6.4 Textareas
Mesmas medidas dos inputs (altura mínima `md` = 44px, expansível verticalmente). Resize vertical apenas. Placeholder em `--ds-text-muted`.

### 6.5 Cards
| Propriedade | Valor |
| :--- | :--- |
| Padding | 20px (md), 24px (lg) |
| Border-radius | 12px (lg), 16px (xl para cards de destaque) |
| Border | 1px `--ds-border` |
| Background | `--ds-card` |
| Sombra | `--ds-shadow-sm` (padrão), `--ds-shadow-md` (hover elevado) |

### 6.6 Badges
| Propriedade | Valor |
| :--- | :--- |
| Padding horizontal | 8px |
| Padding vertical | 2px |
| Border-radius | 6px (sm) / 9999px (pílula) |
| Font-size | 12px |
| Peso | 600 |
| Text-transform | uppercase (opcional para categorias) |

**Variantes de cor:** default (secundário), primary, success, error, warning, info — cada uma com bg (opacidade 10–15% da cor semântica) e texto na cor semântica correspondente.

### 6.7 Modais
| Propriedade | Valor |
| :--- | :--- |
| Largura máxima | 560px (md), 720px (lg) |
| Padding | 24px |
| Border-radius | 16px |
| Background | `--ds-background` |
| Sombra | `--ds-shadow-lg` |
| Backdrop | rgba(15, 23, 42, 0.4) light / rgba(0, 0, 0, 0.6) dark, blur |

**Comportamento (acessível):**
- Fecha com tecla `Esc`.
- Fecha com clique no backdrop (exceto quando ações destrutivas exigem confirmação explícita — nesse caso, apenas `Esc` e botão "Cancelar").
- Foco gerenciado: ao abrir, foco move para o primeiro elemento interativo; ao retornar ao foco no modal ao tentar sair por Tab; ao fechar, foco retorna ao elemento que abriu o modal.
- `aria-modal="true"`, `role="dialog"`, `aria-labelledby` no título.

### 6.8 Tabelas
| Propriedade | Valor |
| :--- | :--- |
| Padding das células | 12px (sm), 16px (md) |
| Border-radius | 8px (container), 0px (células internas) |
| Border | 1px `--ds-border` apenas inferior |
| Background | `--ds-background` |
| Zebra striping | `--ds-background-secondary` em linhas pares (opcional) |
| Alinhamento texto | esquerda (texto), direita (datas/numéricas quando aplicável) |
| Hover linha | bg `--ds-background-secondary` (sombra sutil) |

**Estado vazio:** ilustração/ícone grande (48px), título h3, descrição body, CTA primário centralizado.

### 6.9 Skeletons
- Cor base: `--ds-background-secondary`.
- Cor de brilho: `--ds-border` com gradiente animado (shimmer) da esquerda para a direita.
- Border-radius: 4px (texto), 9999px (avatar/círculo), 8px (botão/card).
- Velocidade da animação: 1.5s, infinite, ease-in-out.

### 6.10 Navegação

#### Navbar
| Propriedade | Valor |
| :--- | :--- |
| Altura | 64px (desktop), 56px (mobile) |
| Fundo | `--ds-background` |
| Border inferior | 1px `--ds-border` |
| Sombra | `--ds-shadow-xs` (quando fixo/scrollado) |
| Padding horizontal | 20px |
| Ícones | 20px |
| Texto dos links | 14px, peso 500 |

**Estados:**
- Link ativo: texto `--ds-primary`, bg surface sutil (`--ds-background-secondary` com opacidade baixa).
- Link inativo: texto `--ds-text-secondary`, hover `--ds-text-primary`.
- Visitante: links `Home`, `Login`, `Cadastro`.
- Autenticado: links `Gerador de Desculpas`, `Minhas Desculpas`, e-mail do usuário, botão `Logout`.

#### Sidebar
Não prevista no escopo MVP (apenas navbar). Caso adotada futuramente: largura 240px (desktop), oculta em mobile (drawer), fundo `--ds-background-secondary`, itens com padding 12px 16px, border-radius 8px, ícone 20px, texto 14px.

#### Bottom-tab
Não prevista no escopo MVP (aplicação web desktop-first). Caso adotada futuramente em mobile: altura 60px, 3–5 itens, ícone 24px, label 12px, fundo `--ds-background`, border superior `--ds-border`.

---

## 7. Layout e Posicionamento

### 7.1 Container
| Token | Valor | Uso |
| :--- | :--- | :--- |
| `--ds-container-max` | 1200px | Largura máxima do conteúdo principal |
| `--ds-container-padding` | 20px | Padding horizontal do container |

### 7.2 Breakpoints responsivos (Tailwind padrão)
| Breakpoint | Valor | Uso |
| :--- | :--- | :--- |
| `sm` | 640px | Mobile grande / tablets pequenos |
| `md` | 768px | Tablets |
| `lg` | 1024px | Desktops pequenos |
| `xl` | 1280px | Desktops grandes |

### 7.3 Margens e grid de página
- Margem externa da página: 20px (mobile), 24px (tablet+), 40px (desktop centralizado quando container com max-width).
- Gap entre seções: 40px (mobile), 64px (desktop).
- Tabela "Minhas Desculpas": rolagem horizontal (`overflow-x-auto`) em mobile quando colunas excederem a largura.
- Modal de exclusão: centralizado, com adaptação visual em mobile (largura 90% ou 95%).

---

## 8. Acessibilidade Visual

### 8.1 Contraste mínimo (WCAG AA)
| Par | Contraste mínimo | Aplicação |
| :--- | :--- | :--- |
| Texto normal sobre fundo | 4.5:1 | `--ds-text-primary` / `--ds-text-secondary` sobre `--ds-background` / `--ds-card` |
| Texto grande (≥18px ou ≥14px negrito) | 3:1 | Títulos, labels de destaque |
| Elementos gráficos e componentes de UI | 3:1 | Bordas de inputs, botões, ícones funcionais |
| Toasts | 4.5:1 (texto) / 3:1 (ícones) | Canto superior direito, `aria-live="polite"` |

### 8.2 Áreas de toque (mobile)
- Mínimo: **44×44px** para todos os elementos interativos (botões, links, ícones de ação, itens de lista).
- Espaçamento mínimo entre alvos de toque: 8px.

### 8.3 Outros requisitos de acessibilidade
- Labels visíveis em todos os campos de formulário (não depender apenas de placeholder).
- `aria-live="polite"` nos Toasts (sucesso/erro).
- Foco visível em todos os elementos interativos (anel `--ds-primary`).
- Teclado navegável: Tab, Enter, Espaço, `Esc` (modais).
- Cores não usadas como único meio de transmitir informação (ícones + texto juntos).
- Redução de movimento: respeitar `prefers-reduced-motion` (desabilitar shimmer de skeletons e animações pesadas).

---

## 9. Resumo das escolhas visuais

- **Marca:** DesculpaAI — estilo minimalista, moderno, leve e confiante; referências em produtos de IA (Perplexity/Linear/Notion).
- **Cor primária:** Indigo `#6366F1` (ações primárias, links ativos). Secundária slate `#64748B`. Destaque âmbar `#F59E0B`. Semânticas: sucesso verde `#10B981`, erro vermelho `#EF4444`, alerta âmbar `#F59E0B`, info azul `#3B82F6`.
- **Modos:** Light padrão + Dark suportado via classe `dark`.
- **Tipografia:** Inter, escala H1 (36px) → Caption (12px), pesos 400/500/600/700, line-height 1.2–1.5.
- **Espaçamento:** grid base 4px; border-radius 4–16px + full; sombras xs–lg.
- **Ícones:** Lucide React, tamanhos 16/20/24/32 px, stroke 1.5.
- **Componentes:** botões/inputs/selects/textareas/cards/badges/modais/tabelas/skeletons em sm/md/lg com estados default/hover/active/focus/disabled/loading.
- **Navbar dinâmica:** visitante (Home/Login/Cadastro) vs autenticado (Gerador/Minhas Desculpas/e-mail/Logout). Sem sidebar nem bottom-tab no MVP.
- **Layout:** container max 1200px, breakpoints Tailwind (sm/md/lg/xl), tabela com rolagem horizontal em mobile.
- **Acessibilidade:** contraste WCAG AA (4.5:1 normal / 3:1 grande), toque mínimo 44×44px, labels visíveis, aria-live em toasts, modais com Esc/backdrop e foco gerenciado.

---

**Próximo passo:** aguardo sua aprovação deste DESIGN_SYSTEM.md antes de avançar para a criação do TASKS.md.
