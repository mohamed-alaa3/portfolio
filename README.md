# Mohamed Alaa — Personal Portfolio

A static, bilingual (English / Arabic) portfolio with a cinematic dark theme, a light theme, and lots of motion.
Plain HTML, CSS and JavaScript — no build step, no framework.

**Highlights**

- Preloader with a split-panel reveal, then a hero intro: a giant name behind a cut-out portrait, crossing ribbons and mouse parallax
- A draggable ID badge on a physics lanyard in the About section (verlet rope — drag it, throw it)
- "Mohamed's Assistant": a bilingual chat widget that answers questions about the work, opens case studies and collects project briefs (EmailJS or WhatsApp)
- Starfield background with parallax and shooting stars, custom cursor, magnetic buttons
- Smooth scrolling (Lenis) and scroll-driven animations (GSAP + ScrollTrigger)
- 3D tech orbit for skills, stacked project cards with hover-to-scroll screenshots
- Full-screen case studies that open from the click point
- A dedicated Flutter / Dart section with the O GYM app screens
- Arabic (RTL) / English switch, dark / light switch (View Transitions), contact form via EmailJS

## Run locally

Serve the folder with any static server (the GitHub section needs `http://`, not `file://`):

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## File structure

```
portfolio/
├── index.html              ← all sections and markup
├── css/style.css           ← design tokens, dark/light themes, RTL, responsive
├── js/
│   ├── i18n.js             ← every English + Arabic string (I18N object)
│   ├── data.js             ← projects, skill orbit, skill groups
│   ├── main.js             ← preloader, smooth scroll, animations, nav, theme, language
│   ├── badge.js            ← the draggable lanyard badge
│   ├── starfield.js        ← background canvas
│   ├── skills.js           ← tech orbit + skill cards
│   ├── projects.js         ← project cards + case-study modal
│   ├── github.js           ← latest repos from the GitHub API
│   ├── contact.js          ← form validation + EmailJS
│   └── assistant.js        ← the chat assistant (answers, project brief flow)
├── assets/
│   ├── images/             ← profile photos (+ transparent cut-outs used in the hero, badge and footer)
│   ├── projects/           ← screenshots (*-cover.jpg, *-full.jpg, ogym-*.jpg)
│   └── certificates/
└── resume/Mohamed-Alaa-CV.pdf
```

## Editing content

- **Text** (both languages): `js/i18n.js`. Keys are referenced in `index.html` via `data-i18n`, `data-i18n-html` and `data-i18n-attr`.
- **Projects**: `js/data.js` → `PROJECTS`. Each project has `name`, `summary`, `features`, `role` and `tags` in `en` / `ar`, plus `stack`, `url`, `accent` and screenshots.
  - Web projects use `image` (a full-page screenshot that scrolls on hover) and `cover`.
  - Mobile projects use `type: "mobile"` and a `screens` array.
- **Skills**: `ORBIT` (the three rings of icons) and `SKILL_GROUPS` (the cards) in `js/data.js`.
- **Assistant**: answers live in `A` and keywords in `INTENTS` inside `js/assistant.js` (English + Egyptian Arabic). It is rule-based — no AI service and nothing is stored. Project briefs go out through the same EmailJS template as the contact form.

## Screenshots

`assets/projects/*-full.jpg` are full-page captures of each live site, 900 px wide. Some backends were offline or had no products when they were captured, so those pages were rendered with sample data purely for the screenshots — the live projects themselves were not changed.

## Libraries (CDN)

GSAP 3 + ScrollTrigger, Lenis, EmailJS, Bootstrap Icons, Devicon icons, Google Fonts (Bricolage Grotesque, Instrument Serif, Manrope, JetBrains Mono, Alexandria, IBM Plex Sans Arabic).
Lenis (smooth scrolling) is the exception: it lives in `js/vendor/lenis.min.js`, wrapped in a function, because the CDN build declares one-letter globals (`t`, `i`, …) that clash with the `t()` translation helper in `js/i18n.js`.
If the animation libraries fail to load, the site falls back to a static, fully readable version.

## Deploy

Any static host works (GitHub Pages, Vercel, Netlify). Upload the folder as is.
