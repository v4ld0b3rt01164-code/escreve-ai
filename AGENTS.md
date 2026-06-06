# EscreveAI — AGENTS.md

## Stack
- Next.js 16.2.7 (App Router, Turbopack), Tailwind v4, TypeScript
- No `src/` dir — `app/`, `components/`, `lib/` at root
- AI via OpenRouter API (OpenAI SDK apontado para `https://openrouter.ai/api/v1`)

## Commands
```bash
npm run dev      # dev server
npm run build    # production build
npm run lint     # ESLint (zero config)
```

## Env
`OPENROUTER_API_KEY` no `.env.local`. A chave atual está em `.env.local` — trocar para produção.

## Arquitetura

### Fluxo de geração
1. Componentes client-side (`app/page.tsx`) enviam `POST { type, fields }` para `/api/generate`
2. API route monta prompt via `lib/prompts.ts` e chama `lib/openrouter.ts`
3. Resposta `{ text }` ou `{ error, friendly }` (friendly é a mensagem amigável pra UI)

### Modelos (fallback chain)
Prioridade: gratuitos primeiro → pago como último recurso.
```ts
["openai/gpt-oss-120b:free", "nvidia/nemotron-3-ultra-550b-a55b:free",
 "google/gemma-4-31b-it:free", "meta-llama/llama-3.3-70b-instruct:free",
 "deepseek/deepseek-v4-flash"]  // pago — $0.10/M tokens
```
Se todos falham com 429, mostra erro de quota. Se outro erro, quebra o loop.

### Tailwind v4
- Dark mode fixo via classe `dark` no `<html>` + `@custom-variant dark (&:where(.dark, .dark *))` no CSS
- Sem `tailwind.config.ts` — configuração via `@theme inline` no CSS
- Cores: `zinc-*` (fundo), `violet-*` (acento)

### Sem banco
- Histórico: React state, máximo 5 itens, perdido no refresh
- Nenhuma auth, nenhuma rota protegida

### Tipos de texto (`lib/types.ts`)
`"instagram" | "facebook" | "linkedin" | "email" | "marketing"`
Cada tipo com seu conjunto de campos em `DynamicForm.tsx` e prompt em `lib/prompts.ts`.

### Ícones (`components/icons.tsx`)
Componentes SVG inline para cada tipo de texto. Renderizados via `TypeIcon({ type })` no `TextTypeSelector`.

### Animações (`app/globals.css`)
Classes utilitárias `.animate-fade-in` e `.animate-fade-in-up` via `@keyframes`. Usadas em `HeroSection` e nos containers de `page.tsx`.

## Convenções de código
- Componentes em `components/`, imports com `@/` (ex: `@/lib/types`)
- Props tipadas com `interface Props` local em cada componente
- `"use client"` só em componentes com estado/efeitos
- Reset de formulário ao trocar tipo via `key={selectedType}` no `DynamicForm` (sem `useEffect`)
