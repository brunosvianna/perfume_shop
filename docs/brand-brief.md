# Brand Brief — Maison des Parfums

Preencha este documento conforme tomar decisões. Cada campo aqui alimenta UI, copy, SEO e materiais de marketing.

## 1. Essência da marca

- **Nome**: Maison des Parfums
- **Slug / URL**: `maisondesparfums.com.br` _(a confirmar)_
- **Tagline curta** (até 8 palavras): _ex.: "A casa dos perfumes que você procura"_
- **Tagline expandida** (até 25 palavras): _________________________________________
- **Proposta de valor** (o que oferecemos que ninguém mais oferece, em 1 frase): _________________________________________

## 2. Público

- **Persona 1** (nome fictício, idade, profissão, faixa de renda, o que busca em perfumaria, onde compra hoje):
- **Persona 2**:
- **Persona 3**:

## 3. Tom de voz

Marque o que **se aplica** e o que **não se aplica**:

| Atributo | É | Não é |
|---|---|---|
| Sofisticado | ☐ | ☐ |
| Acessível | ☐ | ☐ |
| Técnico/educacional | ☐ | ☐ |
| Sensorial/poético | ☐ | ☐ |
| Informal | ☐ | ☐ |
| Místico/exótico (para árabes) | ☐ | ☐ |

## 4. Identidade visual

### Paleta oficial

| Cor | HEX | Uso sugerido | Token Tailwind |
|---|---|---|---|
| Cream | `#efe6d8` | Fundo padrão, papel, cartões | `cream` |
| Iris (lilás) | `#c481fc` | Acento, linhas, hover, highlights | `iris` |
| Iris Deep (violeta profundo) | `#470381` | Botões primários, títulos display, links | `iris-deep` |
| Obsidian | `#0f0f0f` | Texto base, contornos, contraste forte | `obsidian` |

### Logo

- **Símbolo**: flor estilizada de 5 pétalas, traço orgânico/manual, **fundo transparente, sem contorno**.
- **Arquivos-mestre**: `docs/brand-assets/logo/` (ver README dessa pasta).
- **Versão atualmente em uso**: `flor-iris.png` (lilás `#c481fc`) → cópia em `apps/storefront/public/logo.png`.
- **Variações disponíveis**: iris, iris-deep, obsidian, cream e outline — uma por cor da paleta. Algumas precisam ser repostas (ver aviso em `docs/brand-assets/README.md`).
- **Aplicação**: sobre `cream` → iris / iris-deep / obsidian. Sobre `iris-deep` ou `obsidian` → cream / outline.

### Tipografia

Mesmo par tipográfico da loja-irmã **Maison des Decants** para coerência de brand family. Ambas no Google Fonts, gratuitas, carregadas via `next/font`:

- **Cormorant Garamond** — serifada para títulos (h1, h2, h3) e elementos de destaque. Pesos 300, 400, 500, 600, com itálico. Dá o tom editorial e premium da marca.
- **Inter** — sem serifa para texto de corpo, botões, navegação e UI. Variable font, todos os pesos disponíveis automaticamente. Garante legibilidade e limpeza.

Tokens Tailwind: `font-display` (Cormorant) e `font-sans` (Inter — padrão herdado pelo `<body>`).

Configuração viva em [apps/storefront/app/layout.tsx](apps/storefront/app/layout.tsx) e [apps/storefront/tailwind.config.ts](apps/storefront/tailwind.config.ts).

### Estilo de fotografia (a definir)

- _ex.: fundo escuro com luz lateral / lifestyle clean / close-up macro do frasco e do lacre_

### Motifs / símbolos secundários

- A flor do logo como elemento decorativo isolado.
- Possíveis: linhas finas violetas, arabescos sutis, granulações de papel.

## 5. Concorrência / referências

Sites de referência (BR e internacionais):

1. _________________________________________ — _o que admira_
2. _________________________________________ — _o que admira_
3. _________________________________________ — _o que admira_

## 6. Diferenciais (já definidos)

1. **Autenticidade**: lacre fotografado, batch code visível, NF na entrega.
2. **Curadoria editorial**: famílias olfativas, casas, perfumistas, guias.
3. **Gifting / unboxing**: embalagem premium, opções de presente.
4. **Clube de fidelidade**: pontos, níveis, acesso antecipado.

## 7. Operação

- **CNPJ**: _a abrir (status: ____________)_
- **Regime tributário**: _a definir com contador_
- **Endereço fiscal / centro de distribuição**: _____________
- **Capacidade inicial de estoque** (R$): _____________
- **Categorias iniciais a lançar**:
  - [ ] Importados (Creed, Maison Margiela, Dior privé, etc.)
  - [ ] Nicho (Parfums de Marly, Roja, Amouage, MFK, etc.)
  - [ ] Árabes (Lattafa, Afnan, Khadlaj, etc.)
  - [ ] Indianos / attars (opcional)

## 8. Catálogo inicial

Lista preliminar de ~20–40 produtos para o lançamento (preencher depois com fornecedor):

| Casa | Perfume | Família | ml | Preço-alvo |
|---|---|---|---|---|
| | | | | |
