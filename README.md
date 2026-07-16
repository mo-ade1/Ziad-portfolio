# Ziad Ahmed — Network Security Portfolio

A React + Vite + Tailwind CSS portfolio site for Ziad Ahmed, Jr. Network Security Engineer.

## Pages
- **Home** — hero intro + quick stats + core skills
- **About** — bio, education, and a full certifications gallery (10 credentials)
- **Projects** — 4 hands-on labs derived from his certification tracks
- **Contact** — contact links + a message form (opens the visitor's email client via `mailto:`)

## Before deploying
1. Open `src/data/content.js` and replace the placeholder `email` and `linkedin` values in the `profile` object with Ziad's real contact email and LinkedIn URL.
2. Run `npm install` then `npm run dev` to preview locally, or `npm run build` to produce a production build in `dist/`.

## Stack
React 19 · Vite · Tailwind CSS v4 · react-router-dom · lucide-react icons

## Notes
- The contact form has no backend — it opens the visitor's default email app pre-filled with their message. To collect submissions directly (e.g. via a form service like Formspree or EmailJS), that can be wired in later.
- All certificate images and the profile photo are already placed in `public/certs/` and `public/profile/`.
