# apps/cms — Payload CMS

CMS editorial do **Maison des Parfums**. Responsável por conteúdo de marca, curadoria e SEO: páginas de famílias olfativas, perfumistas, casas, guias de compra, banners de home, FAQ, política de autenticidade.

> Conteúdo de **produto/preço/estoque** fica no Medusa (`apps/commerce`). Aqui é o conteúdo **editorial** que envolve o produto.

## Setup inicial (rodar UMA vez)

Esta pasta está intencionalmente vazia. Use o instalador oficial do Payload v3:

```bash
# A partir da raiz do monorepo, no terminal WSL:
cd apps/cms
npx create-payload-app@latest . --template website --no-deps
```

Depois do instalador:

1. Renomeie o `package.json` para `@maison-des-parfums/cms`.
2. Apague qualquer `pnpm-lock.yaml` local (o monorepo usa um só na raiz).
3. Configure `.env` com `DATABASE_URI` (pode compartilhar o Postgres do Medusa em databases diferentes, ou usar um banco separado no Neon).
4. Rode em dev na porta 3001: ajuste `PORT=3001` no `.env` ou no script.
5. Acesse `http://localhost:3001/admin` e crie o primeiro usuário.

## Coleções planejadas (Fase 2)

- **`Houses`** — Casas (Creed, Parfums de Marly, Lattafa, Amouage, etc.) com história, país, foto, link para produtos relacionados (via slug Medusa).
- **`Perfumers`** — Perfumistas (Francis Kurkdjian, Jacques Cavallier, etc.).
- **`OlfactoryFamilies`** — Famílias olfativas com descrição, perfis de público, exemplos.
- **`Notes`** — Notas (bergamota, oud, jasmim, sândalo...) reutilizadas em produtos.
- **`Guides`** — Artigos editoriais ("Como escolher seu primeiro nicho", "Diferenças entre attar e EDP").
- **`HomeBanners`** — Banners da home com agendamento e CTA.
- **`AuthenticityRecords`** — Histórico público de lotes (batch code → foto do lacre → data de chegada) para consulta de transparência.
- **`FAQs`** — Por categoria (entrega, autenticidade, devolução).
- **`Pages`** — Páginas estáticas (Sobre, Política de Privacidade, LGPD, Termos).

## Integração com a storefront

O Next.js consome o Payload via REST/GraphQL. Padrão sugerido:

- Páginas dinâmicas em `apps/storefront/app/(content)/[...slug]/page.tsx` que buscam por slug do Payload.
- ISR com revalidação por webhook (Payload aciona Next quando conteúdo é publicado).
