# Roadmap — Maison des Parfums

Espelho resumido do plano completo (`claude-como-voce-ja-steady-hummingbird.md`). Atualize conforme avança.

## Fase 0 — Fundação (Semanas 1–3)  · em andamento

- [x] Repo criado (`project_bruno/perfume_shop`)
- [x] Scaffold do monorepo (Turborepo + Next.js + slots para Medusa e Payload)
- [x] Replit config inicial
- [ ] Abrir CNPJ + alinhar regime tributário com contador
- [ ] Registrar `maisondesparfums.com.br` e e-mails (Google Workspace)
- [ ] Briefing de marca preenchido (`docs/brand-brief.md`)
- [ ] Contratar designer (logo, paleta, fontes) — opcional na Fase 0

## Fase 1 — MVP funcional interno (Semanas 4–10)

- [ ] Provisionar Medusa em `apps/commerce` + Postgres Neon + Redis Upstash
- [ ] Provisionar Payload em `apps/cms`
- [ ] Modelar catálogo no Medusa com atributos custom (notas, família, batch code, etc.)
- [ ] Storefront: home, listagem, PDP, carrinho, checkout, conta, busca
- [ ] Integrar Mercado Pago (Pix + cartão parcelado)
- [ ] Integrar Melhor Envio (cálculo de frete)
- [ ] Integrar Bling/Tiny para emissão de NF-e
- [ ] Ambiente de staging com domínio próprio

## Fase 2 — Diferenciais premium (Semanas 11–18)

- [ ] **Autenticidade**: batch code por lote + foto do lacre + página "Como verificar"
- [ ] **Curadoria**: Payload com Houses, Perfumers, Famílias, Notas, Guias
- [ ] **Gifting**: opções no checkout (embrulho, cartão, ocultar valor)
- [ ] **Clube/fidelidade**: pontos por R$, resgate em amostras, níveis
- [ ] **Busca avançada**: Meilisearch indexado com filtros por nota/família/ocasião

## Fase 3 — Conteúdo, foto e SEO (Semanas 19–22)

- [ ] Sessão de fotos profissional (frascos + lifestyle + macro do lacre)
- [ ] 15–25 artigos editoriais publicados no Payload
- [ ] SEO: schema.org Product/Offer/Review, sitemap, OG
- [ ] Lighthouse mobile >90
- [ ] E-mail automation (Klaviyo/Resend): welcome, carrinho, pós-compra

## Fase 4 — Soft launch (Semanas 23–26)

- [ ] Lista VIP (opt-in da loja de decants)
- [ ] A/B tests em PDP e checkout
- [ ] Ajuste de logística e embalagem
- [ ] Auditoria LGPD + segurança

## Fase 5 — Lançamento público (Semana 26+)

- [ ] Campanhas pagas (Meta + Google Shopping)
- [ ] Monitoramento de KPIs (CAC, AOV, conversão, LTV)
