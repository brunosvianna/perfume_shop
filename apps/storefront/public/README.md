# public/ — Assets estáticos da storefront

Arquivos que o Next.js serve diretamente em `/`.

## Logos e favicon

| Arquivo | Uso | Origem |
|---|---|---|
| `logo.png` | Logo padrão (flor iris/lilás) — usado na home | `docs/brand-assets/logo/flor-iris.png` |

> Outras variantes (obsidian, cream, iris-deep, outline) ficam em `docs/brand-assets/logo/`. Quando precisar usar uma em uma seção específica, copie para cá com nome descritivo (ex.: `logo-cream.png`).

## Favicon (Next 15 App Router)

Para o favicon aparecer no navegador, salve **uma** das opções abaixo na pasta `apps/storefront/app/` (não aqui em `public/`):

- `app/icon.png` (recomendado) — 512×512 PNG do logo da flor
- `app/icon.svg` — versão vetorial (se tiver)
- `app/apple-icon.png` — 180×180 PNG (iOS home screen)

O Next gera as variações de tamanho automaticamente.

## OpenGraph (compartilhamento em redes sociais)

Salve em `app/opengraph-image.png` (1200×630) para o card de link bonito quando alguém compartilhar.
