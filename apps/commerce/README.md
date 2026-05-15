# apps/commerce — Medusa.js v2

Motor de e-commerce do **Maison des Parfums**. Responsável por: catálogo de produtos, carrinho, checkout, pedidos, pagamentos, frete, clientes e integrações fiscais (Bling/Tiny).

## Setup inicial (rodar UMA vez)

Esta pasta está intencionalmente vazia. O Medusa v2 tem um instalador oficial que cria a estrutura, instala dependências e provisiona o banco. Rode-o aqui dentro:

```bash
# A partir da raiz do monorepo, no terminal WSL:
cd apps/commerce
npx create-medusa-app@latest . --skip-db --skip-migrations --no-browser
```

> Use `.` (ponto) como nome do projeto para criar dentro desta pasta (não criar subpasta).
> `--skip-db` é opcional: pule se quiser configurar o Postgres depois.

Depois do instalador rodar:

1. Edite `package.json` da `apps/commerce` para usar o nome `@maison-des-parfums/commerce` (mantém padrão do workspace).
2. Mova qualquer `pnpm-lock.yaml` criado aqui para a raiz (o monorepo usa um lockfile só).
3. Configure `.env` apontando para Postgres (Neon recomendado em prod) e Redis (Upstash recomendado em prod).
4. Rode migrações: `pnpm --filter @maison-des-parfums/commerce exec medusa db:migrate`.
5. Crie usuário admin: `pnpm --filter @maison-des-parfums/commerce exec medusa user -e admin@maisondesparfums.com.br -p <senha>`.

## Plugins a adicionar depois (Fase 1–2)

- **`@medusajs/payment-stripe`** ou plugin Mercado Pago (Pix + cartão parcelado BR).
- **Plugin de frete Melhor Envio** (community/custom — pode precisar implementar).
- **Plugin de NF-e Bling/Tiny** (integração via webhook custom — documentar quando construir).
- **Plugin de busca Meilisearch**: `@rokmohar/medusa-plugin-meilisearch` (ou Algolia).

## Atributos custom planejados (Fase 1)

Estender o produto Medusa com:

- `notes_top`, `notes_heart`, `notes_base` (relação para `Note`).
- `perfumer`, `house`, `year`, `family` (Chypre / Floral / Oriental / Amadeirado / etc.), `gender`, `sillage`, `longevity`.
- `batch_code` (por variante/lote), `authenticity_photo_url`, `country_of_origin`.
- `is_limited_edition`, `restock_expected_at`.

## Estrutura esperada após o setup

```
apps/commerce/
├── src/
│   ├── admin/        # extensões do painel admin
│   ├── api/          # endpoints custom (NF-e webhook, auth batch code, etc.)
│   ├── modules/      # módulos custom (autenticidade, gifting, fidelidade)
│   ├── subscribers/  # eventos (order.placed → emite NF-e via Bling)
│   └── workflows/    # workflows custom
├── medusa-config.ts
├── package.json
└── tsconfig.json
```
