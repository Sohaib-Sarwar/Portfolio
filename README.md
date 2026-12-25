# Sohaib Sarwar: Portfolio

The source of my portfolio site: experience, AI and full-stack products, client work, skills and certifications.

**Live site:** https://sohaib-sarwar.vercel.app

![Pobbo & Pals, one of the featured projects](portfolio/src/assets/projects/pobbo-and-pals.webp)

## Featured products

| Product | What it is | Links |
|---|---|---|
| **Whysly** | AI meeting assistant for Windows, in 13 languages | [Website](https://whysly.vercel.app) · [Demo video](https://whysly.vercel.app/demo/whysly-demo.mp4) · [Code](https://github.com/Sohaib-Sarwar/whysly-2.0) |
| **Fintraxa** | AI money copilot for Pakistan's retail investors | [Live](https://fintraxa.vercel.app) · [Code](https://github.com/Sohaib-Sarwar/Fintraxa) |
| **Pobbo & Pals** | Talking 3D cartoon friends for children, built on open-source models | [Live](https://pobbo-and-pals.vercel.app) · [Demo video](https://pobbo-and-pals.vercel.app/film) · [Code](https://github.com/Sohaib-Sarwar/pobbo-and-pals) |
| **PSX-MUFAP Microservice** | Open API for Pakistan stock and mutual fund data | [Docs](https://sohaib-sarwar.github.io/PSX-MUFAP-MicroService/) · [Code](https://github.com/transfinancial/PK-Finance-Microservices) |

Client work for US companies is under NDA, so the site shows only the stack and the outcomes.

## Built with

React 19, Vite 7, Framer Motion and plain CSS. Hosted on Vercel.

- All text lives in one file, `portfolio/src/data/portfolio.js`, so content changes never touch the components.
- The build writes the finished page into the HTML with its CSS inline, so the first response is enough to paint, with or without JavaScript.
- The globe and clock are drawn by hand, without a 3D library: 7,000 evenly spaced points and a 1 KB land mask, shaded by the real position of the sun. Turn the clock and the daylight moves.
- Everything animated stops when it leaves the screen, and follows the visitor's reduced-motion setting.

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
  src/data/        all site content and the tech icons
  src/components/  one component and one stylesheet per section
  src/lib/         shared time, frame loop and glass effect
  src/assets/      project images and logos
  scripts/         pre-rendering and the globe's land mask
```

## Contact

[Portfolio](https://sohaib-sarwar.vercel.app) · [LinkedIn](https://www.linkedin.com/in/muhammadsohaibsarwar/) · [GitHub](https://github.com/Sohaib-Sarwar)
