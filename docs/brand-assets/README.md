# Brand Assets — Maison des Parfums

Arquivos-mestre da marca. **Não são servidos pela web** — quando precisar usar um em produção, copie para `apps/storefront/public/`.

## Estrutura

```
docs/brand-assets/
└── logo/
    ├── flor-iris.png         ← lilás #c481fc  (versão padrão atual)
    ├── flor-iris-deep.png    ← violeta #470381
    ├── flor-obsidian.png     ← preto #0f0f0f
    ├── flor-cream.png        ← creme #efe6d8
    └── flor-outline.png      ← outline ultra-fino (decorativo)
```

## Quando usar cada variante

| Variante | Fundo recomendado | Uso típico |
|---|---|---|
| `flor-iris.png` | `cream` `#efe6d8` | Padrão, hero, header |
| `flor-iris-deep.png` | `cream` ou imagens claras | Versão mais sóbria/luxo |
| `flor-obsidian.png` | `cream` | Material impresso, NF, contraste máximo |
| `flor-cream.png` | `iris-deep` `#470381` ou `obsidian` `#0f0f0f` | Footer escuro, hero escuro |
| `flor-outline.png` | qualquer | Marca d'água, padrão de fundo, decoração sutil |

## Como usar uma variante na storefront

1. Copie o arquivo daqui para `apps/storefront/public/` (renomeando se quiser).
2. Importe via `<Image src="/nome-do-arquivo.png" ... />` no Next.

A variante padrão (`flor-iris.png`) já está disponível em `apps/storefront/public/logo.png`.

## Regras de uso

- **Fundo transparente sempre** — o PNG é PNG-32 com alpha. Não achatar em fundo branco/colorido.
- **Tamanho mínimo legível**: 32×32 (favicons). Abaixo disso a flor perde definição — considere uma versão "mark" simplificada se for usar muito pequeno.
- **Espaço de respiro**: manter pelo menos a largura de uma pétala em volta do logo.
- **Não distorcer**: manter proporção original. Não esticar nem comprimir.
- **Não recolorir manualmente**: use a variante correspondente à cor desejada.

## Origem

Arquivos fornecidos pelo Bruno (originalmente em `logo/` na raiz do repo, renomeados de `66.png`–`70.png` para nomes descritivos em 2026-05-15).
