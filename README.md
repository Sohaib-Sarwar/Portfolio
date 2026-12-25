# Sohaib Sarwar: Portfolio

The source of my portfolio site: experience, AI and full-stack products, client work, skills and certifications.

**Live site:** https://sohaib-sarwar.vercel.app

![Pobbo & Pals, one of the featured projects](portfolio/src/assets/covers/pobbo-and-pals.webp)

## Featured products

| Product | What it is | Links |
|---|---|---|
| **Whysly** | AI meeting assistant for Windows, in 13 languages | [Website](https://whysly.vercel.app) · [Demo video](https://whysly.vercel.app/demo/whysly-demo.mp4) · [Code](https://github.com/Sohaib-Sarwar/whysly-2.0) |
| **Fintraxa** | AI money copilot for Pakistan's retail investors | [Live](https://fintraxa.vercel.app) · [Code](https://github.com/Sohaib-Sarwar/Fintraxa) |
| **Pobbo & Pals** | Talking 3D cartoon friends for children, built on open-source models | [Live](https://pobbo-and-pals.vercel.app) · [Demo video](https://pobbo-and-pals.vercel.app/film) · [Code](https://github.com/Sohaib-Sarwar/pobbo-and-pals) |
| **PSX-MUFAP Microservice** | Open API for Pakistan stock and mutual fund data | [Docs](https://sohaib-sarwar.github.io/PSX-MUFAP-MicroService/) · [Code](https://github.com/transfinancial/PK-Finance-Microservices) |

Client work for US companies is under NDA, so the site shows only the stack and the outcomes.

## Built with

React 19, Vite 7 and plain CSS, with no other runtime library. Hosted on Vercel.

- All text lives in one file, `portfolio/src/data/portfolio.js`, so content changes never touch the components.
- The build writes the finished page into the HTML with its CSS inline, so the first response is enough to paint.
- Fonts, logos and images are served by the site itself. The fonts are cut down to the characters in use, and the portrait comes in AVIF and WebP at three sizes.
- The large words are drawn as font outlines that stretch only in their straight parts, so the strokes keep their thickness on every screen.
- The globe and clock are drawn by hand, without a 3D library: 7,000 evenly spaced points and a 1 KB land mask, shaded by the real position of the sun.
- Animation stops when it leaves the screen, and follows the visitor's reduced-motion setting.

## Run it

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

## Layout

```
portfolio/
  src/data/        all site content, letter outlines and the land mask
  src/components/  one file per section
  src/lib/         shared time, frame loop and portrait light
  src/assets/      photos, covers, logos, badges and fonts
  scripts/         pre-rendering and the generators for the letters and the globe
```

`src/assets/photos/` holds two portraits. `front` is in use; `turned` is ready to replace it, see `src/components/Portrait.jsx`.

## Versions

`main` is the live site. Every design is kept on its own branch.

| Branch | Design |
|---|---|
| `release/v1-original` | The first design |
| `release/v2-glass` | Glass navigation bar, interactive clock and globe |
| `release/v3-timeline` | Results-first experience, new clock, shorter cards on phones |
| `release/v4-poster` | The current design |

## Credits

League Gothic, Mona Sans and Waterfall (SIL Open Font License), Material Icons (Apache 2.0), technology logos from Devicon (MIT).

## Contact

[Portfolio](https://sohaib-sarwar.vercel.app) · [LinkedIn](https://www.linkedin.com/in/muhammadsohaibsarwar/) · [GitHub](https://github.com/Sohaib-Sarwar)
