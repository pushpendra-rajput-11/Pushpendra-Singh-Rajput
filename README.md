# Pushpendra Rajput — Portfolio (React + Tailwind CSS)

A responsive dark-olive themed developer portfolio built with React, Vite and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Open the printed local URL (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

Output goes to `dist/`. Deploy that folder to Vercel, Netlify, or GitHub Pages.

## Project structure

```
src/
  data.js              # All content (edit this to update text/links)
  App.jsx              # Assembles all sections
  components/
    Navbar.jsx          # Sticky nav, mobile menu
    Hero.jsx             # Intro + signature "code card"
    About.jsx
    Skills.jsx
    Experience.jsx
    Projects.jsx
    Achievements.jsx
    Contact.jsx           # Working form (opens mail app) + copy email
    Footer.jsx
```

## Customize

- Edit `src/data.js` to change any text, links, projects, or skills.
- Colors/fonts live in `tailwind.config.js`.
- Replace the GitHub/LinkedIn/CodeChef URLs in `data.js` with your real profile links.
# Pushpendra-Singh-Rajput
