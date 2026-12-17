# Jignesh Prajapati Portfolio

Modern portfolio built with React and Vite (Rolldown), featuring project case studies, skills timeline, and contact form support.

Live site: https://jigneshprotfolio.vercel.app/

## Highlights

- Responsive portfolio with light and dark themes
- A playable BizNest inventory demo, a filterable project archive, and shareable case-study URLs
- Original project screenshots and mobile-friendly galleries
- Experience, education, and skills pages
- Contact form when EmailJS is configured; direct email otherwise

The BizNest demo is client-side only. Its products, inventory, and sales are sample data; nothing is saved or sent. Reset or refresh to start over.

## Tech Stack

- React 19
- React Router
- Vite (via `rolldown-vite`)
- Express (optional local server in `server/`)

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables:

Copy `.env.example` to `.env` and set your EmailJS credentials.

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Detailed setup: see `EMAILJS_SETUP.md`.

3. Run development server:

```bash
npm run dev
```

## Available Scripts

- `npm run dev` - Start Vite dev server
- `npm run build` - Production build
- `npm run preview` - Preview built app locally
- `npm run lint` - Run ESLint
- `npm run server` - Start local Express server with nodemon

## Project Structure

```text
.
├── src/                  # Frontend source
├── public/               # Static assets
├── server/               # Optional backend endpoint(s)
├── docs/                 # Static docs/deploy assets
├── EMAILJS_SETUP.md
├── TROUBLESHOOTING.md
└── vite.config.js
```

## Notes

- `dist/` is generated during build and is not committed.
- The Vercel rewrites let readers open project detail links directly.
- Keep `.env` private. Use `.env.example` for shared config keys.

## License

For personal portfolio use.
