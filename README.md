# Implicit Security

Business website for Implicit Security (a trading name of Nekura Systems Inc.). Built with React, TypeScript, and Vite.

## Site

A single page with anchor-linked sections:

- **Hero** — positioning statement and an index of the three products
- **Palisade** — a runtime for AI agents you cannot fully trust (working prototype)
- **Holdbound** — payment-change verification for small and midsize businesses (in development)
- **Proofbound** — continuous insurance and questionnaire evidence (in development)
- **Why us** — company background and team
- **How we work** — operating principles
- **Contact** — `mailto` to reach the team

## Tech Stack

- React 19 + TypeScript
- Vite 6
- Hand-authored CSS (IBM Plex type, navy/teal palette, light/dark via `prefers-color-scheme`)

## Getting Started

```bash
npm install
npm run dev
```

The dev server starts at `http://localhost:3000`.

## Scripts

| Command           | Description                  |
| ----------------- | ---------------------------- |
| `npm run dev`     | Start dev server on port 3000 |
| `npm run build`   | Production build             |
| `npm run preview` | Preview production build     |
| `npm run clean`   | Remove `dist` folder         |
| `npm run lint`    | Type-check with `tsc`        |

## Environment Variables

Copy `.env.example` to `.env` and fill in the values:

| Variable         | Description                        |
| ---------------- | ---------------------------------- |
| `GEMINI_API_KEY` | API key for Google Gemini AI calls |
| `APP_URL`        | URL where the app is hosted        |

## Project Structure

```
src/
├── components/
│   ├── Navbar.tsx    # sticky header + anchor nav
│   └── Footer.tsx
├── pages/
│   └── Home.tsx      # all page sections
├── App.tsx
├── main.tsx
└── index.css
```
