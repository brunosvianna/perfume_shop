# Getting Started — Maison des Parfums

Guia passo a passo para sair do scaffold atual até ter as três aplicações rodando.

## Pré-requisitos

- **Node 22** (no Replit já vem via `replit.nix`; local: `nvm install 22`).
- **pnpm 9** (`corepack enable && corepack prepare pnpm@9.12.0 --activate`).
- **Conta no Replit** (você já tem).
- **Conta no GitHub** (já tem) e este repo clonado em `~/project_bruno/perfume_shop`.

## Passo 1 — Instalar dependências do scaffold inicial

A partir da raiz do repo:

```bash
pnpm install
```

Isso instala `turbo`, `typescript`, `prettier` na raiz e as deps do `apps/storefront`.

## Passo 2 — Subir a storefront (página "em construção")

```bash
pnpm --filter @maison-des-parfums/storefront dev
```

Acesse `http://localhost:3000`. Você deve ver a página "Maison des Parfums — em construção".

> No Replit, basta clicar **Run** — o workflow padrão sobe a storefront.

## Passo 3 — Provisionar o Medusa (commerce)

Siga `apps/commerce/README.md`. Em resumo:

```bash
cd apps/commerce
npx create-medusa-app@latest . --skip-db
# escolha "Use existing database" e aponte para o Postgres do Replit ou Neon
```

Depois rode migrações e crie usuário admin (instruções no README do app).

## Passo 4 — Provisionar o Payload (CMS)

Siga `apps/cms/README.md`. Em resumo:

```bash
cd apps/cms
npx create-payload-app@latest . --template website --no-deps
```

Configure `.env` e crie o primeiro usuário admin em `http://localhost:3001/admin`.

## Passo 5 — Conectar a storefront ao Medusa

No `apps/storefront/.env`, preencha:

```
NEXT_PUBLIC_MEDUSA_BACKEND_URL=http://localhost:9000
NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY=<criar no admin do Medusa>
```

Instale o SDK na storefront:

```bash
pnpm --filter @maison-des-parfums/storefront add @medusajs/js-sdk
```

A partir daí: criar páginas de listagem (`/perfumes`), PDP (`/perfumes/[handle]`), carrinho e checkout consumindo o SDK.

## Passo 6 — Branding

Preencha `docs/brand-brief.md`. Decisões dali (paleta, tipografia, tom de voz) vão pra:
- `apps/storefront/tailwind.config.ts` (cores, fontes)
- `apps/storefront/app/layout.tsx` (metadata)
- Logo em `apps/storefront/public/`

## Passo 7 — Domínio & DNS

Quando tiver o CNPJ e a marca:
1. Registre `maisondesparfums.com.br` (ou `.com`) no Registro.br/Cloudflare/Namecheap.
2. Aponte para o Replit Deployment (ou Cloudflare → Replit).
3. Crie subdomínios:
   - `www` ou raiz → storefront
   - `cms.` → Payload admin
   - `api.` → Medusa backend

## Passo 8 — Primeiro deploy de staging

```bash
pnpm build
```

No Replit: clique **Deploy** e escolha **Autoscale**. O `.replit` já tem os comandos de build e run configurados.

## Próximos passos depois disso

Ver `docs/ROADMAP.md` para Fases 1–5.
