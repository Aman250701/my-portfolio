# Developer Portfolio (Astro + Vercel)

A fast, static, dark-editorial portfolio built with **Astro** and ready for free hosting on **Vercel**.

## Quick Start

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Build static site to dist/
npm run preview  # Preview production build locally
```

## Customize Your Portfolio

All personal info, links, projects, experience, skills, and education live in **one file**:

- [`src/data/site.ts`](src/data/site.ts)

What you can swap in minutes:
- **Profile & hero**: name, monogram, role, headline, availability badge, email, location, and bio
- **Projects**: add/remove case studies (automatically generates `/projects/<slug>` pages and updates category filters and `sitemap.xml`)
- **Project screenshots**: place images inside `public/images/` and set `image: '/images/your-shot.png'` on any project (or keep the built-in vector previews)
- **Portrait**: place a photo in `public/images/` and set `portraitImage: '/images/portrait.jpg'`
- **Resume**: `/resume` renders a printable, ATS-friendly CV synced to `src/data/site.ts`. To serve a custom PDF instead, add `public/resume.pdf` and set `resumeUrl: '/resume.pdf'`
- **Contact form**: works out of the box with a prefilled `mailto:` fallback. To receive submissions directly in your inbox, create a free form on [Formspree](https://formspree.io) and set `siteConfig.formEndpoint` in `src/data/site.ts`
- **Live URL**: update `site` in `astro.config.mjs`, `siteConfig.url` in `src/data/site.ts`, and `Sitemap:` in `public/robots.txt` after deploying

## Deploy for Free (GitHub + Vercel)

1. Create a new repository on [GitHub](https://github.com/new) (public or private).
2. Push this project to GitHub:
   ```bash
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git branch -M main
   git push -u origin main
   ```
3. Go to [Vercel](https://vercel.com), sign in with GitHub, and click **Add New → Project**.
4. Import your repository. Vercel auto-detects **Astro** (`npm run build`, output `dist/`).
5. Click **Deploy**. Your site will be live on a free `*.vercel.app` domain with HTTPS, and every push to `main` redeploys automatically.
6. *(Optional)* Add a custom domain under **Project Settings → Domains**.

> Note: Ensure Vercel uses Node.js 22+ (or 24.x) in **Project Settings → Build & Development Settings → Node.js Version**, matching `engines.node` in `package.json`.
