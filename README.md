# Praveen Kumar Cirasani: Portfolio

**Live site (share this link): https://praveen-cirasani.github.io/praveen-portfolio/**

| | |
|---|---|
| Live portfolio | https://praveen-cirasani.github.io/praveen-portfolio/ |
| Resume (direct download) | https://praveen-cirasani.github.io/praveen-portfolio/Praveen_Cirasani_Resume.pdf |
| Source code | https://github.com/Praveen-cirasani/praveen-portfolio |
| Deploy status | https://github.com/Praveen-cirasani/praveen-portfolio/actions |

Every push to `main` rebuilds and republishes the live site in about a minute.

Static portfolio site built with [Astro](https://astro.build) 5, TypeScript and plain CSS. No client framework; a few small scripts handle the theme toggle, mobile menu and scroll reveal.

## Run

```bash
npm install
npm run dev        # http://localhost:4321/praveen-portfolio/
npm run build      # checks placeholders, then builds to dist/
npm run preview
npm run test:links # after a build: checks every internal link, asset and #anchor
```

Requires Node 18.20+, 20.3+ or 22+.

## Edit content

All text lives in `src/data/`:

| File | Contents |
|---|---|
| `profile.ts` | Name, links, hero, about, capabilities |
| `experience.ts` | Jobs and the education/career timeline |
| `skills.ts` | Skill groups and levels (daily / working / exploring) |
| `projects.ts` | The 7 case studies and their involvement labels |
| `ai.ts` | AI and Innovation section |

Put `{{TODO: ...}}` anywhere you still need to fill something in; `npm run build` fails until it is gone.

To change your resume, replace `public/Praveen_Cirasani_Resume.pdf`.

## Deploy (GitHub Pages)

`astro.config.mjs` is set for `https://praveen-cirasani.github.io/praveen-portfolio/`. If you rename the repo, update `site` and `base` there, `siteUrl` in `src/data/profile.ts`, the sitemap line in `public/robots.txt` and `BASE` in `scripts/check-links.mjs`.

The workflow in `.github/workflows/deploy.yml` builds and publishes on every push to `main`. In the repo go to Settings, Pages, Source, and choose "GitHub Actions".

## Content policy

No patient data, source code, credentials, private URLs or internal architecture. Case studies are anonymized and carry no invented metrics.
