# Chhorvy — Personal Portfolio

A modern, responsive single-page portfolio for a web developer, built with **React + Vite + Tailwind CSS**. Smooth-scroll navigation, fixed navbar, mobile menu, and subtle hover animations. Ready to deploy on **Vercel**.

## Sections
- **Hero** — name, tagline, and GitHub / LinkedIn / Email buttons on a gradient background
- **About** — bio + a highlighted **Global Korea Scholarship (GKS)** achievement card
- **Skills** — HTML, CSS, JavaScript, React, Tailwind, Git, Node.js
- **Projects** — 3 cards with screenshot placeholder, tags, Live Demo & GitHub buttons
- **Contact** — name/email/message form + social links
- **Footer** — copyright

## ✏️ Personalize it (one place to edit)
Open [`src/App.jsx`](src/App.jsx) and edit the **`CONFIG`** object at the very top — your name, tagline, email, GitHub/LinkedIn URLs, bio paragraphs, skills, and projects all live there. No need to hunt through the markup.

To use real project screenshots, drop images in `public/` and replace the "Screenshot Placeholder" `<div>` in `ProjectCard` with an `<img>` (an example is commented right there).

### Making the contact form actually send
Currently the form opens the visitor's email app (mailto). To receive messages directly, sign up for a free service like [Formspree](https://formspree.io) or [Getform](https://getform.io) and set the `<form>` `action` + `method="POST"`.

## Run locally
```bash
npm install
npm run dev
```
Then open the URL Vite prints (usually http://localhost:5173).

## Build
```bash
npm run build      # outputs to /dist
npm run preview    # preview the production build
```

## 🚀 Deploy to Vercel
1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → **New Project** → import the repo.
3. Vercel auto-detects Vite. Defaults are correct:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**. Done. 🎉

_(Or run `npx vercel` from this folder if you have the Vercel CLI.)_
