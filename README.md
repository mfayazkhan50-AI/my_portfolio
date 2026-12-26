# Muhammad Fayaz Khan — Portfolio

Personal portfolio for Muhammad Fayaz Khan, an independent Python AI Agent & RAG Engineer. Built with React, Vite, React Router, and custom CSS.

## Routes

- `/` — Home
- `/services` — Services and engineering process
- `/projects` — Featured AI agent, RAG, and LLM projects
- `/about` — Background, approach, and proof of work (`/founder` redirects here)
- `/contact` — Project inquiry form and direct channels

## Development

```sh
npm install
npm run dev
npm run lint
npm run build
npm run preview
Configuration
Copy .env.example to .env.local and set only public values:

VITE_SITE_URL — canonical site origin (defaults to https://mfayazkhan.vercel.app)

VITE_CONTACT_EMAIL — public contact email

VITE_FORM_ENDPOINT — optional Formspree endpoint (falls back to prefilled mailto: if unset)

VITE_BOOKING_URL — optional Cal.com / Calendly embed URL

VITE_WHATSAPP_URL — optional business WhatsApp URL

VITE_PLAUSIBLE_DOMAIN — optional Plausible analytics domain