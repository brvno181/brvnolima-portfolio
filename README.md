# Brvno Lima — Portfolio (`brvnolima-portfolio`)

Site de portfólio bilíngue (**Inglês principal + Português**) replicando o design system do template **Andrew** (`andrew-template.framer.website`) / `brvnolima.framer.website`, com **storytelling livre por projeto** (texto + imagens intercalados em Markdown/MDX) e deploy gratuito.

---

## 1. Design System (Extraído do Framer)
- **Tipografia:** `Inter` (`400` Regular, `500` Medium, `700` Bold), tracking negativo em títulos (`-0.04em` a `-0.06em`), `line-height: 1.1em–1.4em`.
- **Escala:** Hero `96px` | Seções/Cases `32px–56px` | Subtítulos/Intro `20px–28px` | Corpo `16px` | Nav/Pílulas/Metadados `14px`.
- **Paleta:**
  - Fundo: `#FFFFFF`
  - Texto principal / Cards escuros (Hero e Footer): `#000000`
  - Texto secundário / Metadados: `#999999`
  - Inputs do formulário: `#111111`
  - Navbar flutuante & badges: `rgba(34, 34, 34, 0.8)`
  - Divisores/bordas: `#8888884D`
  - Pílulas claras / Card `Next project`: `rgba(0, 0, 0, 0.05)`
- **Grid & Raios:**
  - Margem externa e gap fixo: `8px`
  - Cards grandes (Hero, Projetos, Foto, Footer): `border-radius: 15px`
  - Navbar / Botões: `8px` | Tags / CTAs: `999px` (pill)
  - Cards da Home: 2 colunas, proporção ~4:5, blur + marquee horizontal + pílula `Open Project` no hover.

---

## 2. Estrutura de Páginas e Funcionalidades
- **Navbar flutuante (`sticky`):** `Home`, `Works`, `About` (`/#about`), `Contact` (`/#contact`) + seletor de idioma **`EN | PT`**.
- **Home (`/` e `/pt`):** Hero escuro (`Brvno Lima`), grid 2×2 dos 4 projetos, botão `See all works`, seção `About me` + `Services` + retrato P&B, Footer com formulário de contato funcional (gratuito via Formspree/Web3Forms) + links corrigidos (`mailto:bruno.olg.lima.contato@gmail.com`, LinkedIn, Behance).
- **Works (`/works`):** Lista vertical full-width com cards desfocados, título e pílulas de serviços.
- **Páginas de Case (`/works/[slug]`):**
  - Hero full-width com título centralizado.
  - Metadados à esquerda (`Client`, `Year`, `Services`, `Credits`) + introdução à direita.
  - **Corpo em Markdown/MDX livre:** alternância real de blocos de texto (storytelling) e imagens/galerias em largura total, como no Adobe Portfolio.
  - Bloco final `Next project` (50/50).

---

## 3. Projetos a Migrar (4 Cases)
1. **Eudaimonia** (`/works/eudaimonia`) — `Brand Identity`, `Brand Strategy`, `Illustration`
2. **Angriff™** (`/works/angriff`) — `Brand Identity`, `Brand Strategy`, `Print Design`
3. **Endêmica UFG** (`/works/endemica-ufg`) — `Brand Identity`, `Brand Strategy`
4. **Pomotivity** (`/works/pomotivity`) — `Brand Identity`, `UI/UX Design`, `Mobile App Design`

---

## 4. Stack & Deploy Gratuito
- **Sugestão de stack:** **Astro** ou **Next.js (App Router)** + Tailwind CSS + Content Collections (Markdown/MDX).
- **Hospedagem:** **Vercel** ou **Cloudflare Pages** (R$ 0, HTTPS, sem marca d'água).
