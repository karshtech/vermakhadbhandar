<div align="center">

<a href="https://vermakhadbhandar.onrender.com/">
  <img src="public/favicon.svg" alt="Verma Khad Bhandar Emblem" width="84" height="84" />
</a>

# VERMA KHAD BHANDAR · वर्मा खाद भंडार

**हर खेत की तरक्की, हमारी जिम्मेदारी — Growing Better Crops. Building a Better Tomorrow.**

A cinematic, bilingual (हिन्दी / English) web experience built for **Verma Khad Bhandar**, an agricultural supplies center in Rasra–Kurem, Ballia (Uttar Pradesh) — combining 120-frame scroll-scrubbed photography, Three.js WebGL atmosphere, GSAP ScrollTrigger storytelling, procedural Web Audio ambiance, and practical farmer decision tools.

<p>
  <a href="https://vermakhadbhandar.onrender.com/">
    <img src="https://img.shields.io/badge/🌐_Live_Website-vermakhadbhandar.onrender.com-103D28?style=for-the-badge&labelColor=082B1C" alt="Live Website" />
  </a>
  <a href="https://maps.app.goo.gl/oWXYbJfeAPS23hrL9">
    <img src="https://img.shields.io/badge/📍_Storefront-Rasra,_Uttar_Pradesh-83B83D?style=for-the-badge&labelColor=082B1C" alt="Storefront Location" />
  </a>
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/License-All_Rights_Reserved-E8B94F?style=for-the-badge&labelColor=082B1C" alt="All Rights Reserved License" />
  </a>
</p>

<p>
  <img src="https://img.shields.io/badge/React_18-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React 18" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Three.js_%2B_R3F-000000?style=flat-square&logo=threedotjs&logoColor=white" alt="Three.js and React Three Fiber" />
  <img src="https://img.shields.io/badge/GSAP_ScrollTrigger-88CE02?style=flat-square&logo=greensock&logoColor=082B1C" alt="GSAP ScrollTrigger" />
  <img src="https://img.shields.io/badge/Framer_Motion-0055FF?style=flat-square&logo=framer&logoColor=white" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/Lenis_Smooth_Scroll-14251A?style=flat-square" alt="Lenis Smooth Scroll" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Bilingual-हिन्दी_%2F_English-B5D957?style=flat-square" alt="Bilingual Hindi and English" />
</p>

<p>
  <a href="#-signature-interactive-features">Features</a> ·
  <a href="#-visual-journey-gallery">Visual Gallery</a> ·
  <a href="#-architecture--rendering-pipeline">Architecture</a> ·
  <a href="#-multi-page-experience-map">Pages</a> ·
  <a href="#-design-system--tokens">Design System</a> ·
  <a href="#-project-structure">Structure</a>
</p>

<br />

<a href="https://vermakhadbhandar.onrender.com/">
  <img src="public/images/social/og-home.jpg" alt="Verma Khad Bhandar — Cinematic Agricultural Web Experience" width="100%" />
</a>

</div>

---

> [!TIP]
> **Explore the Live Experience:** Visit **[vermakhadbhandar.onrender.com](https://vermakhadbhandar.onrender.com/)** — scroll through the 6-stage farming hero, toggle **हिन्दी / EN** in the header, enable the synthesized **Farm Ambiance** audio, or try the interactive **Farm Guidance Calculator** on the Products page.

---

## ✨ Signature Interactive Features

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🎬 120-Frame Scroll-Scrubbed Hero + WebGL</h3>
      <p>
        An HTML5 Canvas sequence of <strong>120 WebP frames</strong> pinned across <code>550vh</code> via GSAP ScrollTrigger and Lenis smooth scrolling, layered beneath a lazy-loaded <strong>Three.js / React Three Fiber</strong> atmospheric sky featuring a glowing sun corona and 320 wind-reactive pollen spores.
      </p>
    </td>
    <td width="50%" valign="top">
      <h3>🃏 Pinned 3D Card-Stack Storytelling</h3>
      <p>
        A 3-chapter scroll choreography (<code>StorytellingSection</code>) that scales, dims, and stacks cards in 3D perspective (<code>transformPerspective: 1200</code>) — guiding visitors from <em>Soil Foundation</em> through <em>Vigorous Growth</em> to <em>Bountiful Harvest</em>.
      </p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>🧮 Interactive Farm Guidance Calculator</h3>
      <p>
        Built for practical field decisions: farmers pick their crop (<strong>Wheat, Paddy, Mustard, Potato</strong>), field size in Bigha, and growth stage (<strong>Basal, Tillering, Grain Filling</strong>) to receive stage-specific NPK &amp; micronutrient guidance with one-tap pre-filled WhatsApp consultation.
      </p>
    </td>
    <td width="50%" valign="top">
      <h3>📅 Seasonal Crop Advisory Calendar</h3>
      <p>
        Interactive <strong>Rabi</strong>, <strong>Kharif</strong>, and <strong>Zaid</strong> season explorer presenting sowing &amp; harvest windows, regional Ballia/Rasra crops, and step-by-step stage nutrition &amp; pest-scouting advice.
      </p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>🌿 Procedural Web Audio Farm Ambiance</h3>
      <p>
        Zero-bandwidth ambient soundscape (<code>useFarmAmbiance</code>) synthesized 100% in the browser with the <strong>Web Audio API</strong> — combining LFO-modulated low-pass pink noise for a gentle field breeze with randomized oscillator birdsong chirps.
      </p>
    </td>
    <td width="50%" valign="top">
      <h3>🖱️ Bilingual Custom Cursor &amp; Motion</h3>
      <p>
        Spring-physics pointer (<code>CustomCursor</code>) that morphs into contextual Hindi/English pills (<code>देखें</code>, <code>ZOOM</code>, <code>गणना</code>, <code>CALL</code>), paired with magnetic action buttons and automatic bypass for touch devices &amp; <code>prefers-reduced-motion</code>.
      </p>
    </td>
  </tr>
</table>

---

## 🧭 Deep-Dive Interactive Breakdown

<details>
<summary><b>🌾 Explore the 6-Stage Scroll-Synchronized Farming Journey (Frames 1–120)</b></summary>

<br />

Each scroll milestone synchronizes the 120-frame Canvas sequence, Three.js camera choreography, accent palette, and kinetic word-by-word typography:

| Stage | Hindi Title | English Title | Frame Range | Scroll Progress | Accent |
| :---: | :--- | :--- | :---: | :---: | :---: |
| **01** | खेत की जुताई | Land Preparation &amp; Ploughing | `001 – 020` | `0.00 – 0.17` | `#B58D57` |
| **02** | बीज की बुवाई | Certified Seed Sowing | `021 – 039` | `0.17 – 0.33` | `#83B83D` |
| **03** | समय पर सिंचाई | Timely Furrow Irrigation | `040 – 057` | `0.33 – 0.48` | `#4FA3E8` |
| **04** | नन्हा अंकुरण | Seedling Germination | `058 – 074` | `0.48 – 0.62` | `#B5D957` |
| **05** | फसल की वृद्धि | Vigorous Crop Growth | `075 – 093` | `0.62 – 0.78` | `#83B83D` |
| **06** | लहलहाती पैदावार | Bountiful Harvest &amp; Golden Yield | `094 – 120` | `0.78 – 1.00` | `#E8B94F` |

> Visitors can also click any stage pill directly in the hero HUD to smoothly scroll-scrub to that exact chapter.

</details>

<details>
<summary><b>🌱 Explore the 4 Core Product Categories &amp; Bilingual Localization</b></summary>

<br />

- **Instant Bilingual Switching (`LanguageProvider`):** Initializes in **Hindi (`hi`)** to match static prerendered HTML cleanly without hydration mismatch, and persists user preference (`vkb_language`) in `localStorage` for instant **हिन्दी ↔ English** switching across all routes, SEO metadata, and WhatsApp pre-filled messages.
- **Product Catalog (`products.ts`):**
  1. **खाद एवं उर्वरक (Fertilizers &amp; Soil Enrichers):** Urea, DAP, NPK complexes (`12:32:16`, `20:20:0:13`), MOP (Potash), Zinc Sulphate, and organic soil enrichers.
  2. **उन्नत बीज (Certified Agricultural Seeds):** High-germination Wheat, Paddy, Mustard, Potato, Maize, and seasonal vegetable varieties.
  3. **कीटनाशक एवं फसल सुरक्षा (Crop Protection &amp; Care):** Targeted insecticides, fungicides, and selective weedicides.
  4. **पौध पोषक एवं टॉनिक (Plant Nutrients &amp; Boosters):** Micronutrients, foliar sprays, and growth stimulators.

</details>

<details>
<summary><b>🔍 Explore SEO, AEO, Prerendering &amp; Accessibility Engineering</b></summary>

<br />

- **Zero-JS First Paint LCP:** An inline `#hero-lcp-container` renders `frame_0001.webp` immediately with `fetchpriority="high"` before JavaScript hydrates.
- **Static Route Prerendering (`scripts/prerender.mjs`):** Generates route-specific HTML snapshots with localized Hindi/English headings, canonical tags, Open Graph cards (`public/images/social/og-*.jpg`), and breadcrumbs.
- **Structured Data &amp; AI Discovery:** Embedded `Schema.org` `@graph` (`Store` / `LocalBusiness`, `WebSite`, `FAQPage`), `sitemap.xml`, `robots.txt`, and `llms.txt` tailored for local search &amp; Answer Engine Optimization (AEO).
- **Accessible Motion &amp; Touch Ergonomics:** Global `useReducedMotionPref` hook disables pinned scroll hijacking and WebGL particles when `prefers-reduced-motion: reduce` is active; floating WhatsApp, direct call, and scroll-to-top controls maintain generous touch targets.

</details>

---

## 📸 Visual Journey Gallery

<table>
  <tr>
    <td align="center" width="50%">
      <img src="public/images/hero/stages/stage1-ploughing-tractor.jpg" alt="Stage 01 — Land Preparation and Ploughing" width="100%" />
      <br />
      <sub><b>Stage 01 · Soil Foundation</b> — Deep ploughing &amp; mineral preparation</sub>
    </td>
    <td align="center" width="50%">
      <img src="public/images/hero/stages/stage4-germination-sprout.jpg" alt="Stage 04 — Seedling Germination" width="100%" />
      <br />
      <sub><b>Stage 04 · Germination</b> — Vigorous emergence from certified seeds</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="public/images/hero/stages/stage6-harvest-golden.jpg" alt="Stage 06 — Bountiful Harvest" width="100%" />
      <br />
      <sub><b>Stage 06 · Golden Harvest</b> — Balanced nutrition to bountiful yield</sub>
    </td>
    <td align="center" width="50%">
      <img src="public/images/shop-exterior.jpg" alt="Verma Khad Bhandar Storefront at Badhubandh Market, Rasra" width="100%" />
      <br />
      <sub><b>Physical Storefront</b> — Interactive lightbox inspection on <code>/visit</code></sub>
    </td>
  </tr>
</table>

---

## ⚡ Architecture & Rendering Pipeline

To keep the initial critical path lean while delivering 3D WebGL and GSAP choreography, heavy modules are deferred until user interaction or idle settlement, and vendor libraries are split into isolated Rollup chunks:

```mermaid
flowchart LR
    A["Zero-JS HTML Shell<br/>frame_0001.webp (LCP)"] --> B["React 18 + Router<br/>Critical Shell Hydrates"]
    B --> C{"User Interaction<br/>or Settlement?"}
    C -->|"Scroll / Pointer / 12s"| D["Lazy WebGL Layer<br/>Three.js + R3F HeroScene"]
    C -->|"Scroll / Idle"| E["DeferredContent<br/>HomeBelowTheFold + GSAP Stack"]
    B --> F["Lazy Route Chunks<br/>About · Products · Agriculture<br/>Visit · Contact · Rasra Hub"]
    D --> G["120-Frame Canvas<br/>+ 320 Pollen Spores"]
    E --> H["Farm Calculator<br/>Seasonal Calendar · Lightbox"]

    style A fill:#082B1C,stroke:#83B83D,color:#F7F6EF
    style B fill:#103D28,stroke:#B5D957,color:#F7F6EF
    style D fill:#1D603A,stroke:#E8B94F,color:#F7F6EF
    style E fill:#1D603A,stroke:#E8B94F,color:#F7F6EF
```

> [!NOTE]
> **Bundle Isolation:** `vite.config.ts` separates `three`, `@react-three/*`, `gsap`, `framer-motion`, `react-router-dom`, `lucide-react`, and `react`/`react-dom` into dedicated chunks and strips heavy below-the-fold dependencies from `modulePreload` on the landing route.

---

## 🗺️ Multi-Page Experience Map

| Route | Page | Experience &amp; Key Components | Live Link |
| :--- | :--- | :--- | :---: |
| `/` | **Home (होम)** | 120-frame scroll hero, WebGL atmosphere, 3-card GSAP stack, brand overview &amp; CTA | [Open](https://vermakhadbhandar.onrender.com/) |
| `/about` | **About Us (हमारे बारे में)** | Brand story, mission, farmer-first principles, and regional commitment | [Open](https://vermakhadbhandar.onrender.com/about) |
| `/products` | **Products (उत्पाद)** | 4-category filterable catalog + interactive **Farm Guidance Calculator** | [Open](https://vermakhadbhandar.onrender.com/products) |
| `/agriculture` | **Agriculture (कृषि जानकारी)** | Soil &amp; NPK guides, **Rabi / Kharif / Zaid Seasonal Calendar**, and farmer FAQs | [Open](https://vermakhadbhandar.onrender.com/agriculture) |
| `/why-choose-us` | **Why Choose Us (हमें क्यों चुनें)** | Core pillars: genuine inputs, agronomic advice, trust, and ongoing support | [Open](https://vermakhadbhandar.onrender.com/why-choose-us) |
| `/visit` | **Visit Us (हमारी दुकान)** | Storefront photography with zoom **LightboxModal** and Google Maps embed | [Open](https://vermakhadbhandar.onrender.com/visit) |
| `/contact` | **Contact (संपर्क)** | Direct call, WhatsApp launcher, business hours, and interactive inquiry form | [Open](https://vermakhadbhandar.onrender.com/contact) |
| `/fertilizer-shop-rasra` | **Rasra &amp; Kurem Hub** | Dedicated local agricultural hub page with regional geo data &amp; AEO FAQs | [Open](https://vermakhadbhandar.onrender.com/fertilizer-shop-rasra) |

---

## 🎨 Design System & Tokens

Rooted in earthy forest greens, vibrant sprout accents, golden harvest highlights, and warm parchment surfaces (`src/styles/design-tokens.css`):

| Token | Hex | Swatch | Role |
| :--- | :---: | :---: | :--- |
| `--color-forest` | `#082B1C` | ![Forest #082B1C](https://img.shields.io/badge/Forest-%23082B1C-082B1C?style=flat-square) | Cinematic dark backdrops, navbar, footer |
| `--color-primary` | `#103D28` | ![Primary #103D28](https://img.shields.io/badge/Primary-%23103D28-103D28?style=flat-square) | Primary brand surfaces &amp; interactive cards |
| `--color-secondary` | `#1D603A` | ![Secondary #1D603A](https://img.shields.io/badge/Secondary-%231D603A-1D603A?style=flat-square) | Hover states &amp; botanical gradients |
| `--color-fresh` | `#83B83D` | ![Fresh #83B83D](https://img.shields.io/badge/Fresh-%2383B83D-83B83D?style=flat-square) | Active borders, accents &amp; progress fills |
| `--color-lime` | `#B5D957` | ![Lime #B5D957](https://img.shields.io/badge/Lime-%23B5D957-B5D957?style=flat-square) | Eyebrow labels, icons &amp; luminous highlights |
| `--color-gold` | `#E8B94F` | ![Gold #E8B94F](https://img.shields.io/badge/Gold-%23E8B94F-E8B94F?style=flat-square) | Sun halo, pollen spores &amp; harvest stage badges |
| `--color-warm-white` | `#F7F6EF` | ![Warm White #F7F6EF](https://img.shields.io/badge/Warm_White-%23F7F6EF-F7F6EF?style=flat-square) | Editorial light-mode canvas |

- **Typography:** `Manrope` for crisp Latin UI &amp; `Noto Sans Devanagari` for balanced, legible Hindi headlines and body copy.
- **Iconography:** 100% crisp SVG vector icons via `lucide-react` plus custom `VermaKhadLogo` SVG emblem.

---

## 📂 Project Structure

<details>
<summary><b>Browse the Codebase Layout</b></summary>

```text
verma-khad-bhandar/
├── public/
│   ├── images/
│   │   ├── hero/
│   │   │   ├── sequence/          # 120 WebP frames + manifest.json for Canvas scrub
│   │   │   └── stages/            # 6 stage visuals (.webp & .jpg)
│   │   ├── social/                # Per-route Open Graph preview cards
│   │   └── shop-exterior.jpg      # Authentic storefront photography
│   ├── llms.txt                   # AI/LLM-readable store & crop reference
│   ├── robots.txt
│   └── sitemap.xml
├── scripts/                       # Asset optimization, static prerendering & audits
├── src/
│   ├── animations/                # Motion variants, page transitions & scroll configs
│   ├── app/                       # App shell and lazy-loaded React Router setup
│   ├── components/
│   │   ├── common/                # HeroSequenceCanvas, CustomCursor, LightboxModal, FloatingActions, MotionFX
│   │   ├── layout/                # Smart Navbar, Footer, PageLayout
│   │   ├── HeroSection.tsx        # Pinned 6-stage hero & WebGL composition
│   │   ├── HeroScene.tsx          # Three.js sun corona & 320 pollen spores
│   │   ├── StorytellingSection.tsx# GSAP 3-chapter stacked card narrative
│   │   ├── FarmCalculator.tsx     # Interactive crop/stage nutrient advisor
│   │   └── SeasonalCalendar.tsx   # Rabi / Kharif / Zaid interactive calendar
│   ├── config/                    # Business info, 6-stage metadata, products & SEO routes
│   ├── hooks/                     # useFarmAmbiance (Web Audio), useSmoothScroll, useReducedMotion
│   ├── i18n/                      # LanguageProvider & bilingual Hindi/English dictionary
│   ├── pages/                     # Home, About, Products, Agriculture, WhyChooseUs, Visit, Contact, LocalRasra
│   └── styles/                    # Brand design tokens & global Tailwind styles
└── index.html                     # Zero-JS LCP shell + Schema.org @graph
```

</details>

---

## 📍 Storefront & Developer Info

<div align="center">

| Business | Location | Hours | Connect |
| :--- | :--- | :--- | :--- |
| **Verma Khad Bhandar (वर्मा खाद भंडार)** | Rasra–Kasimabad Road, Badhubandh Market, Dulahpah, Rasra, UP 221712 | Mon – Sun · 8:00 AM – 7:30 PM | [Live Website](https://vermakhadbhandar.onrender.com/) · [Google Maps](https://maps.app.goo.gl/oWXYbJfeAPS23hrL9) |

<br />

Designed &amp; developed by **Karsh Tech** · **All Rights Reserved** — external use or copying prohibited ([License](LICENSE)).

</div>
