# Mohsen Hami — Academic & AI Engineering Portfolio

Personal academic website hosted on GitHub Pages at **[https://mhmi1.github.io/](https://mhmi1.github.io/)**.

Built with **Next.js 14 (static export)** and **Tailwind CSS**, featuring light/dark themes, interactive publication and project filters, BibTeX citation modals, and structured JSON data under `data/`.

## Local Development

```bash
npm ci
npm run dev
```

## Static Build & Deployment

Pushes to `main` automatically run `.github/workflows/nextjs.yml`, which builds the static export into `./dist` and deploys to GitHub Pages.
