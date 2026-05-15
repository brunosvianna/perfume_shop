# Maison des Parfums

E-commerce premium de perfumaria **importada, nicho e árabe** em frasco inteiro.

> Operação **separada** da loja de decants. Posicionamento premium com 4 pilares: autenticidade (lacre/batch code), curadoria editorial, gifting/unboxing e programa de fidelidade.

## Arquitetura (resumo)

```
┌─────────────────────────────────────────────────────────────────┐
│                       Cloudflare (CDN)                          │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│  Next.js 15 (App Router) · Tailwind · TypeScript                │
│  apps/storefront — site público (porta 3000)                    │
└─────────────────────────────────────────────────────────────────┘
            │                                  │
            ▼                                  ▼
┌─────────────────────────────┐    ┌──────────────────────────────┐
│  Medusa.js v2                │    │  Payload CMS v3              │
│  apps/commerce (porta 9000)  │    │  apps/cms (porta 3001)       │
│  catálogo, carrinho,         │    │  conteúdo editorial,         │
│  checkout, pedidos, fiscal   │    │  curadoria, SEO              │
└─────────────────────────────┘    └──────────────────────────────┘
            │                                  │
            └──────────────┬───────────────────┘
                           ▼
              ┌────────────────────────┐
              │  Postgres (Neon)       │
              │  Redis (Upstash)       │
              │  Storage (Cloudinary)  │
              └────────────────────────┘
```

## Estrutura do repositório

```
maison-des-parfums/
├── apps/
│   ├── storefront/    # Next.js 15 — site público
│   ├── commerce/      # Medusa v2 — motor de e-commerce
│   └── cms/           # Payload v3 — CMS editorial
├── packages/
│   └── shared/        # tipos TS compartilhados
├── docs/              # plano, brand brief, roadmap
├── .replit            # config do Replit
├── replit.nix         # dependências Nix
├── turbo.json         # pipeline Turborepo
├── package.json       # raiz do monorepo
└── pnpm-workspace.yaml
```

## Como rodar (Replit)

1. **Importe este repo no Replit** ("Import from GitHub").
2. Replit detecta o `replit.nix` e instala Node 22, Postgres, Redis, pnpm.
3. Abra o Shell e rode:
   ```bash
   pnpm install
   ```
4. Configure `.env` em cada app (copie de `.env.example`).
5. Storefront sobe sozinho com o botão "Run" (workflow padrão).
6. Para subir tudo: troque o workflow para **Full stack dev** no menu.

## Como rodar (local)

```bash
# Instalar pnpm (uma vez)
corepack enable && corepack prepare pnpm@9.12.0 --activate

# Instalar deps
pnpm install

# Subir storefront
pnpm --filter @maison-des-parfums/storefront dev
```

Depois siga os READMEs em `apps/commerce/` e `apps/cms/` para provisionar Medusa e Payload pela primeira vez.

## Documentação

- [docs/GETTING_STARTED.md](docs/GETTING_STARTED.md) — passo a passo da Fase 0/1
- [docs/ROADMAP.md](docs/ROADMAP.md) — 5 fases até lançamento
- [docs/brand-brief.md](docs/brand-brief.md) — briefing de marca (preencher)
- Plano completo aprovado: `C:\Users\BrunoVianaUneCont\.claude\plans\claude-como-voce-ja-steady-hummingbird.md`

## Status

🚧 **Fase 0 — Fundação.** Scaffold inicial criado. Próximos passos em [docs/GETTING_STARTED.md](docs/GETTING_STARTED.md).
