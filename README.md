# Portfolio

A single-page dev portfolio built with Vite + React + Tailwind CSS.

## Run it locally

```bash
npm install
npm run dev
```

Open the printed localhost URL.

## Make it yours

Almost everything lives in **`src/data.js`** — name, pitch, projects, skills, contact
links. Edit that file first; you likely won't need to touch the components at all.

- **`src/data.js`** — all your content
- **`src/components/`** — one file per section (Hero, Projects, About, Skills, Contact)
- **`tailwind.config.js`** — colors and fonts, if you want to restyle
- **`index.html`** — page title, meta description, favicon

Each project in `data.js` has a `status` of `'live'`, `'wip'`, or `'archived'` — this
controls the colored status dot on the project card.

## Deploy

Push this repo to GitHub, then either:

- **Vercel**: [vercel.com/new](https://vercel.com/new) → import the repo → it auto-detects
  Vite, no config needed.
- **Netlify**: [app.netlify.com](https://app.netlify.com) → import the repo → build command
  `npm run build`, publish directory `dist`.

Both give you a free subdomain immediately and support custom domains after.

## Build for production

```bash
npm run build
```

Output goes to `dist/`.
