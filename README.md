<div align="center">

<h1>Sohaib Sarwar</h1>

<h3>AI and full-stack engineer</h3>

<p>I build AI that listens and talks back, and the platforms US companies run on.<br/>This is the source of my portfolio site.</p>

<p>
  <a href="#in-one-minute"><strong>Overview</strong></a> ·
  <a href="#screens"><strong>Screens</strong></a> ·
  <a href="#featured-products"><strong>Products</strong></a> ·
  <a href="#how-the-page-is-built"><strong>Architecture</strong></a> ·
  <a href="#engineering-decisions"><strong>Engineering</strong></a> ·
  <a href="#run-it-locally"><strong>Run locally</strong></a> ·
  <a href="#versions"><strong>Versions</strong></a>
</p>

<p>
  <img src="https://img.shields.io/badge/React-19-20232a?logo=react" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-7-646cff?logo=vite&logoColor=white" alt="Vite 7" />
  <img src="https://img.shields.io/badge/CSS-no%20framework-1c1c1c" alt="Plain CSS" />
  <img src="https://img.shields.io/badge/Runtime%20libraries-React%20only-d8121c" alt="React is the only runtime library" />
  <img src="https://img.shields.io/badge/Deploy-Vercel-000?logo=vercel" alt="Deployed on Vercel" />
</p>

<a href="https://sohaib-sarwar.vercel.app"><img src="docs/images/tour.webp" alt="A scroll through the live portfolio, from the first screen to the contact form" width="900" /></a>

<sub>A scroll through the live site. Click it to open the real one.</sub>

<p><a href="https://sohaib-sarwar.vercel.app"><strong>Live site</strong></a> · <a href="https://www.linkedin.com/in/muhammadsohaibsarwar/"><strong>LinkedIn</strong></a> · <a href="https://github.com/Sohaib-Sarwar"><strong>GitHub</strong></a></p>

</div>

<table>
  <tr>
    <td align="center"><b>Pre-rendered</b><br/><sub>the finished page is in the first response, with its CSS inline</sub></td>
    <td align="center"><b>Self-contained</b><br/><sub>fonts, logos and images come from the site itself, with no outside requests</sub></td>
    <td align="center"><b>Drawn by hand</b><br/><sub>the globe, the clock and the stretching letters use no 3D or animation library</sub></td>
    <td align="center"><b>Every screen</b><br/><sub>checked in the browser from 320 px phones to wide desktops</sub></td>
  </tr>
</table>

---

## In one minute

**The goal.** A recruiter or client gives a portfolio a few seconds. The first screen has to say who I am, what I
build and what it achieved, on any device, before they decide to scroll.

**What the site does.**

| Section | What it shows |
|---|---|
| First screen | Portrait, role, one clear line and three key numbers |
| Products | Six products, each with a short description, its key numbers and links to the live app, video and code |
| Client platforms | Two platforms for US clients. The work is under NDA, so only outcomes are shown |
| Experience | Each role as a bar on a timeline, with its results |
| Skills and certificates | The stack I use, and Google Cloud badges that link to Credly |
| Time zones | A live clock and a globe with real daylight, for London, Islamabad and New York |
| Contact | A message form that opens the visitor's own email app |

---

## Screens

| Products | Client platforms |
|---|---|
| ![Product section with Whysly and Fintraxa](docs/images/products.webp) | ![Client platforms EZ OMS and Greenloop](docs/images/clients.webp) |
| **Clock and globe** | **Skills and certificates** |
| ![Turning clock beside a dotted globe](docs/images/time.webp) | ![Grid of technology logos above Google Cloud badges](docs/images/skills.webp) |

**On a phone**

<div align="center"><img src="docs/images/phone.webp" alt="Four phone screens: first screen, products, client platforms and globe" width="900" /></div>

---

## Featured products

| | Product | Links |
|---|---|---|
| <img src="portfolio/src/assets/covers/whysly.webp" alt="Whysly cover" width="260" /> | **Whysly**<br/>AI meeting assistant for Windows. Transcribes and translates live calls in 13 languages, suggests replies and writes the notes. | [Website](https://whysly.vercel.app) · [Video](https://whysly.vercel.app/demo/whysly-demo.mp4) · [Code](https://github.com/Sohaib-Sarwar/whysly-2.0) |
| <img src="portfolio/src/assets/covers/fintraxa.webp" alt="Fintraxa cover" width="260" /> | **Fintraxa**<br/>AI money copilot for investors in Pakistan. Every figure is calculated exactly, then explained by AI. | [Live app](https://fintraxa.vercel.app) · [Code](https://github.com/Sohaib-Sarwar/Fintraxa) |
| <img src="portfolio/src/assets/covers/pobbo-and-pals.webp" alt="Pobbo and Pals cover" width="260" /> | **Pobbo & Pals**<br/>Three talking 3D cartoon friends for children, powered by an open-source language model. Every sentence is safety-checked before it is spoken. | [Live app](https://pobbo-and-pals.vercel.app) · [Video](https://pobbo-and-pals.vercel.app/film) · [Code](https://github.com/Sohaib-Sarwar/pobbo-and-pals) |
| <img src="portfolio/src/assets/covers/vornex.webp" alt="Vornex cover" width="260" /> | **Vornex**<br/>Self-custody Android wallet for sending money home. Bitcoin, Ethereum, Tron, Solana, Base and BNB Chain in one app, with a Solidity escrow contract and Uniswap swaps. Built solo, on public test networks. | [Website](https://vornex-wallet.vercel.app) · [Video](https://vornex-wallet.vercel.app/#demo) · [App](https://vornex-wallet.vercel.app/download) · [Code](https://github.com/Sohaib-Sarwar/vornex) |
| <img src="portfolio/src/assets/covers/nirkh.webp" alt="Nirkh cover" width="260" /> | **Nirkh**<br/>Pakistan's market prices, open to all: 1,350+ stocks and mutual funds on a fast website and a free JSON API. It also powers Fintraxa. | [Website](https://nirkh.vercel.app) · [API](https://nirkh.vercel.app/#/api) · [Code](https://github.com/Sohaib-Sarwar/Nirkh) |
| <img src="portfolio/src/assets/covers/thryvena.webp" alt="Thryvena cover" width="260" /> | **Thryvena**<br/>AI speech practice for children, in development for families in the US. | [Product site](https://qa.thryvena.com/) |

---

## How the page is built

```mermaid
flowchart LR
  DATA["data/portfolio.js<br/>all text, numbers and links"] --> COMP["React components<br/>one file per section"]
  COMP --> CLIENT["Vite client build<br/>JS, CSS, fonts, images"]
  COMP --> SERVER["Vite server build<br/>renders the page to HTML"]
  CLIENT --> PRE["prerender.mjs<br/>puts HTML and CSS in one file,<br/>asks for the fonts first"]
  SERVER --> PRE
  PRE --> DIST["dist/index.html<br/>about 50 KB"]
  DIST --> CDN["Vercel<br/>assets cached for a year"]
  CDN --> USER["Visitor sees the page,<br/>then React attaches to it"]
```

The build stops with an error if the page renders empty or a stylesheet is missing, so a broken page is not deployed.

## Engineering decisions

- **One content file.** Every word, number and link lives in `portfolio/src/data/portfolio.js`. Updating a result
  never touches a component.
- **Letters that stretch without distorting.** The large words are font outlines cut at their straight parts. Only
  those parts grow, so the strokes keep their thickness and the word fills any screen shape.
- **A globe without a 3D library.** 7,000 evenly spaced points and a 1 KB land mask, drawn on a canvas and shaded by
  the real position of the sun.
- **Light that rests.** The red edge light is a CSS animation. Script runs only while a pointer moves
  or the page scrolls.
- **Animation only when seen.** The clock and globe stop when they leave the screen, and all motion follows the
  visitor's reduced-motion setting.
- **Small files.** Fonts are cut down to the characters in use, and the portrait comes in AVIF and WebP at three sizes.

### Measured on the live site

| | Fast connection | Simulated slow phone |
|---|---|---|
| First content on screen | 0.7 s | 1.8 s |
| Main image on screen | 0.8 s | 2.3 s |
| Layout shift | 0 | 0 |

<sub>One lab run in Chrome on 25 December 2026. Real visits vary with the device and network.</sub>

---

## Tech stack

| Layer | Choices |
|---|---|
| Interface | React 19, plain CSS, Canvas and SVG |
| Build | Vite 7, a custom pre-render step, ESLint |
| Type and images | Self-hosted WOFF2 fonts, AVIF and WebP |
| Hosting | Vercel, deployed from `main` |

## Repository layout

```
portfolio/
  src/data/        site content, letter outlines and the land mask
  src/components/  one file per section
  src/lib/         shared time, frame loop and portrait light
  src/assets/      photos, covers, logos, badges and fonts
  scripts/         pre-rendering, and the generators for the letters and the globe
docs/images/       pictures used in this README
```

## Run it locally

You need Node.js 20.19 or newer.

```bash
git clone https://github.com/Sohaib-Sarwar/Portfolio.git
cd Portfolio/portfolio
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Starts the site locally |
| `npm run lint` | Checks the code |
| `npm run build` | Builds and pre-renders the site into `dist/` |
| `npm run preview` | Serves the finished build |

---

## Versions

| Before | Now |
|---|---|
| ![Previous design: the name in white on black](docs/images/before.webp) | ![Current design: portrait over the word Engineer in red](docs/images/now.webp) |

`main` is the live site. Each design stays on its own branch.

| Branch | Design |
|---|---|
| [`release/v1-original`](https://github.com/Sohaib-Sarwar/Portfolio/tree/release/v1-original) | The first design |
| [`release/v2-glass`](https://github.com/Sohaib-Sarwar/Portfolio/tree/release/v2-glass) | Glass navigation bar, interactive clock and globe |
| [`release/v3-timeline`](https://github.com/Sohaib-Sarwar/Portfolio/tree/release/v3-timeline) | Results-first experience, new clock, shorter cards on phones |
| [`release/v4-poster`](https://github.com/Sohaib-Sarwar/Portfolio/tree/release/v4-poster) | The current design |
| [`archive/designs`](https://github.com/Sohaib-Sarwar/Portfolio/tree/archive/designs) | Full-page pictures of every version, and the demos in between |

## Credits

League Gothic, Mona Sans and Waterfall (SIL Open Font License), Material Icons (Apache 2.0), technology logos from
Devicon (MIT).

## Contact

[Live site](https://sohaib-sarwar.vercel.app) · [LinkedIn](https://www.linkedin.com/in/muhammadsohaibsarwar/) · [GitHub](https://github.com/Sohaib-Sarwar)
