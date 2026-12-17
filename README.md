# Jignesh Prajapati Portfolio

Personal portfolio built with React and Vite (`rolldown-vite`), featuring project case studies, experience and education timelines, and contact support.

Live site: https://jigneshprotfolio.vercel.app/

## Highlights

- Responsive layout with system-aware light and dark themes
- Filterable project archive (`/projects`) and individual case-study pages (`/projects/:slug`)
- Web and mobile project screenshot galleries
- Experience, education, and skills pages (`/experience`, `/about`)
- Contact form powered by EmailJS when configured, with direct email fallback

## Tech Stack

- React 19
- React Router
- Vite (`rolldown-vite`)
- Express (optional local contact API in `server/`)

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables (optional, for the EmailJS form):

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
├── src/                  # Frontend source, components, pages, and assets
├── public/               # Static favicon and public assets
├── server/               # Optional backend contact API
├── EMAILJS_SETUP.md
├── TROUBLESHOOTING.md
├── vercel.json           # Client-side route rewrites for Vercel
└── vite.config.js
```

## Notes

- `dist/` is generated during build and is not committed.
- Keep `.env` private. Use `.env.example` for shared config keys.

## License

For personal portfolio use.
