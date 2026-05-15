# apps/commerce — Medusa.js v2

Motor de e-commerce do **Maison des Parfums**: catálogo de produtos, carrinho, checkout, pedidos, pagamentos, frete, clientes, cupons e admin.

- Backend roda em `:9000`
- Admin no path **`/operacao`** (não óbvio por segurança) → `http://localhost:9000/operacao`

## ✅ Pré-requisitos

- **Node 22** (já vem no Replit pelo `.replit`)
- **pnpm 9** (`corepack enable && corepack prepare pnpm@9.12.0 --activate`)
- **Postgres 16** + **Redis** (já vêm no `replit.nix` — startup automático via `scripts/dev-services.sh`)

## 🚀 Primeira execução (passo a passo)

Tudo abaixo é executado a partir da **raiz do repositório**, no terminal WSL ou no Shell do Replit.

### 1. Instalar dependências

```bash
pnpm install
```

Isso instala todas as deps do monorepo, incluindo as do Medusa em `apps/commerce`.

### 2. Subir Postgres + Redis locais

```bash
bash scripts/dev-services.sh
```

Saída esperada:
```
✓ Serviços prontos.
  DATABASE_URL=postgres://medusa@127.0.0.1:5432/maison_commerce
  REDIS_URL=redis://127.0.0.1:6379
```

> No Replit, o workflow **"Full stack dev"** já roda esse script automaticamente antes de subir o Medusa.

### 3. Gerar os segredos

```bash
echo "JWT_SECRET=$(openssl rand -hex 32)"
echo "COOKIE_SECRET=$(openssl rand -hex 32)"
```

Copie a saída pra usar no próximo passo. **Nunca cole esses valores em chat, commit ou print.**

### 4. Criar o `.env`

```bash
cp apps/commerce/.env.example apps/commerce/.env
```

Edite `apps/commerce/.env` e preencha:

```env
DATABASE_URL=postgres://medusa@127.0.0.1:5432/maison_commerce
REDIS_URL=redis://127.0.0.1:6379
JWT_SECRET=<cole o gerado no passo 3>
COOKIE_SECRET=<cole o gerado no passo 3>
```

Os outros campos (Mercado Pago, Bling, Resend) ficam vazios por enquanto — preenchemos quando ativarmos cada feature.

### 5. Rodar migrations (criar tabelas)

```bash
pnpm --filter @maison-des-parfums/commerce exec medusa db:setup
```

Isso cria as ~70 tabelas do Medusa no Postgres.

### 6. Seed inicial (regiões, categorias, store BR)

```bash
pnpm --filter @maison-des-parfums/commerce exec medusa exec ./src/scripts/seed.ts
```

A saída ao final imprime a **publishable API key** do storefront. Algo tipo:
```
pk_01HZX...XYZ
```

Copie ela e cole em `apps/storefront/.env` como:
```env
NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY=pk_01HZX...XYZ
```

### 7. Criar usuário admin

```bash
pnpm --filter @maison-des-parfums/commerce exec medusa user \
  -e seu@email.com \
  -p "SuaSenhaForteAqui!"
```

> ⚠️ Use senha **forte** (mín. 12 caracteres, mix de tipos). Esse é o login do `/operacao`.

### 8. Subir o Medusa em dev

```bash
pnpm --filter @maison-des-parfums/commerce dev
```

Espere até ver `Server is ready on port: 9000`.

### 9. Logar no admin

Abra **http://localhost:9000/operacao** e use o e-mail/senha do passo 7.

---

## 🔐 Segurança do admin

- Path não óbvio (`/operacao` em vez de `/admin`).
- Autenticação em tabela **`User`** (separada de `Customer` — cliente nunca acessa admin).
- JWT + cookie httpOnly, segredos via `JWT_SECRET` / `COOKIE_SECRET`.
- CORS travado por env (`ADMIN_CORS`).
- Em prod: adicionar subdomínio próprio (`admin.maisondesparfums.com.br`), Cloudflare na frente, rate limiting nas rotas de auth, e 2FA via plugin community.

## 📦 Estrutura

```
apps/commerce/
├── medusa-config.ts        # config principal (Postgres, Redis, CORS, admin path)
├── package.json
├── tsconfig.json
├── .env / .env.example
└── src/
    ├── admin/              # extensões do admin (widgets, páginas custom)
    ├── api/                # endpoints custom (NF-e webhook, autenticidade, etc.)
    ├── modules/            # módulos custom (wishlist, batch code, etc.)
    ├── subscribers/        # eventos (order.placed → emite NF, etc.)
    ├── workflows/          # workflows custom
    ├── jobs/               # jobs agendados
    ├── links/              # links remotos entre módulos
    └── scripts/
        └── seed.ts         # dados iniciais (regiões, categorias, BRL, etc.)
```

## 🧩 Próximos plugins a adicionar

- `@medusajs/payment-stripe` ou plugin Mercado Pago (Pix + cartão parcelado)
- Plugin de frete Melhor Envio (community / custom)
- Plugin de NF-e Bling/Tiny (custom via webhook)
- `@rokmohar/medusa-plugin-meilisearch` para busca

## 🐛 Troubleshooting

**`relation "..." does not exist`** → faltou rodar `db:setup`. Repete o passo 5.

**`ECONNREFUSED 127.0.0.1:5432`** → Postgres não está rodando. Rode `bash scripts/dev-services.sh`.

**`ECONNREFUSED 127.0.0.1:6379`** → Redis não está rodando. Mesmo script acima.

**Admin não abre em `/operacao`** → verifique se o build do admin rodou. `pnpm --filter @maison-des-parfums/commerce build` força rebuild.

**Esqueci a senha do admin** → crie outro user com `medusa user -e novo@email.com -p NovaSenha!`. Não há reset por e-mail nativo no Medusa core (vem em plugin).
