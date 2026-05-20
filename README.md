# Bell Sttar Hotéis · Nova Identidade Visual

Proposta de redesign para o site da Rede Bell Sttar Conte Hotel — hospedagem em Marau, RS.

Modelo estático em **HTML + Tailwind CSS** com animações de alto impacto via **GSAP / ScrollTrigger** e smooth scroll com **Lenis** (`@studio-freight/lenis`).

---

## Estrutura de páginas

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Home — hero cinematográfico, widget de reservas, hotéis, acomodações em destaque, ofertas, depoimentos, mapa e CTA. |
| `hoteis.html` | Apresentação dos dois hotéis (Perimetral e Centro) e a história da rede. |
| `hotel-perimetral.html` | Página dedicada ao hotel Perimetral, com 6 categorias de acomodação, galeria e localização. |
| `hotel-centro.html` | Página dedicada ao hotel Centro. |
| `acomodacoes.html` | Catálogo unificado das 6 categorias com diárias, comodidades e FAQ. |
| `ofertas.html` | Tarifas especiais (corporativo, longa estadia, lua de mel, family stay etc.). |
| `contato.html` | Contatos dos dois hotéis e formulário de mensagens. |
| `privacidade.html` | Política de privacidade (LGPD). |
| `cookies.html` | Política de cookies. |

---

## Stack visual

- **Tailwind CSS** via Play CDN com tema customizado (cream, copper, ink, ivory).
- **Fraunces** (display) + **Inter** (body) — Google Fonts.
- **GSAP 3.12** + **ScrollTrigger** para animações: split text, parallax, reveals, marquee, magnetic buttons, counters, pin showcase.
- **Lenis 1.0** para scroll suave integrado ao ticker do GSAP.
- Imagens placeholder via Unsplash CDN.
- Mapa Google Maps embed com filtro `saturate / hue-rotate` para harmonizar com a paleta.

### Paleta

| Token | Valor |
|---|---|
| `--cream` | `#f6efe5` |
| `--ivory` | `#fbf8f3` |
| `--copper` | `#b8895a` |
| `--copper-dark` | `#8b6435` |
| `--ink` | `#1c1812` |
| `--ink-soft` | `#4a3f33` |
| `--stone` | `#e8dccb` |

---

## Como abrir

Abra `index.html` direto no navegador, **ou** sirva localmente para evitar bloqueios de CORS:

```powershell
# Python 3
python -m http.server 5500

# ou Node (npx)
npx serve .
```

Depois acesse `http://localhost:5500` (ou a porta indicada).

---

## Animações disponíveis

Atributos `data-*` consumidos pelo `js/animations.js`:

| Atributo | Efeito |
|---|---|
| `data-hero-eyebrow` / `data-hero-title` / `data-hero-sub` / `data-hero-actions` / `data-hero-img` | Sequência de entrada do hero (split chars + parallax). |
| `data-split` | Split de texto por caracteres com reveal no scroll. |
| `data-reveal="up\|down\|left\|right\|scale"` | Reveal direcional com `data-delay`. |
| `data-stagger` | Stagger automático nos filhos diretos. |
| `data-parallax="N"` (dentro de `data-parallax-wrap`) | Parallax vertical em imagens. |
| `data-zoom` | Zoom-out leve scrubbado pelo scroll. |
| `data-pin-showcase` | Section pinada com painéis em desktop. |
| `data-magnetic` | Hover magnético em botões (desktop). |
| `data-counter="N" data-decimals="N"` | Contadores animados. |
| `data-accordion` | FAQ accordion. |
| `data-cookie` / `data-cookie-accept` | Banner de cookies com persistência em `localStorage`. |

Tudo é envolvido por `gsap.matchMedia()` com tratamento para `prefers-reduced-motion`.

---

## Conteúdo importado

Conteúdo extraído do site atual `bellsttar.com.br`:

- Endereços, telefones e e-mails dos dois hotéis em Marau
- Descrição completa das 6 categorias de acomodação com diárias atualizadas
- Texto institucional (LGPD / privacidade / cookies)
- Newsletter, redes sociais e canais de contato

---

## Próximos passos sugeridos

1. Substituir as imagens do Unsplash por fotos reais dos hotéis.
2. Conectar o formulário de contato a um endpoint real (Formspree, Netlify Forms, Sheets etc.).
3. Trocar o widget de reservas pelo motor real (FastBooking, Asksuite, OmniBees etc.).
4. Migrar para um build com Tailwind CLI / Vite quando o conteúdo final for fechado.
