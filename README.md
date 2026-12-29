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
- **Contact** — a contact form that emails the team (API Gateway + Lambda + SES), with a `mailto` fallback

## Tech Stack

- React 19 + TypeScript
- Vite 6
- Hand-authored CSS (IBM Plex type, navy/teal palette, light/dark via `prefers-color-scheme`)
- Contact form backend: Amazon API Gateway (HTTP API) → AWS Lambda (Node.js) → Amazon SES, deployed via CloudFormation (`infra/`)

## Environment

The contact form reads the API endpoint from `VITE_CONTACT_API_URL` at build time
(see `.env.example`). Without it the form shows a direct-email fallback. The value is
the `ContactApiUrl` output of the CloudFormation stack in `infra/contact-api.yaml` and is
set as an Amplify build variable for the `production` and `preview` environments.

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
| `npm run dev:host`| Dev server exposed on the local network (opt-in) |
| `npm run build`   | Production build             |
| `npm run preview` | Preview production build     |
| `npm run clean`   | Remove `dist` folder         |
| `npm run lint`    | Type-check with `tsc`        |

## Project Structure

```
src/
├── components/
│   ├── Navbar.tsx      # sticky header + anchor nav
│   ├── Footer.tsx
│   └── ContactForm.tsx # contact form (posts to the SES-backed API)
├── pages/
│   └── Home.tsx        # all page sections
├── App.tsx
├── main.tsx
└── index.css

infra/
├── contact-api.yaml    # CloudFormation: HTTP API + Lambda + IAM + SES send
└── contact/
    └── index.mjs       # Lambda handler
```

## Contact form infrastructure

Deploy or update the backend from `infra/`:

```bash
cd infra/contact && npm install && cd ..
aws cloudformation package \
  --template-file contact-api.yaml \
  --s3-bucket <us-east-1-artifact-bucket> \
  --output-template-file packaged.yaml --region us-east-1
aws cloudformation deploy \
  --template-file packaged.yaml \
  --stack-name implicit-security-contact \
  --capabilities CAPABILITY_IAM --region us-east-1
```

The SES domain identity (`implicitsecurity.com`) must be verified for sending. Visitor
confirmation emails require SES production access; until it is granted the inquiry
notification still sends and the confirmation is skipped without failing the request.
