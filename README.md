# sanathpabba.com

Personal site of Sanath Pabba. Built from scratch with [Next.js](https://nextjs.org/) (App Router) and [Tailwind CSS](https://tailwindcss.com/) v4, deployed on [Vercel](https://vercel.com/).

## Pages

| Route                                             | What it shows                                                 |
| ------------------------------------------------- | ------------------------------------------------------------- |
| `/`                                               | Hero, stats, featured projects, latest posts, subdomain cards |
| `/about`                                          | Bio, experience timeline, skills, education, certifications   |
| `/projects`                                       | All projects                                                  |
| `/blog`                                           | Posts list; `/blog/<slug>` for each post                      |
| `/rss.xml`                                        | RSS feed                                                      |
| `/sitemap.xml`, `/robots.txt`, `/opengraph-image` | Generated SEO files and social preview image                  |

## Editing content

Almost everything is plain data, so you rarely need to touch components:

- **Profile, skills, education, certifications, awards, subdomains:** `lib/site.ts`
- **Experience timeline:** `lib/experience.ts`
- **Projects:** `lib/projects.ts` (set `featured: true` to show one on the home page)
- **Colours:** CSS variables at the top of `app/globals.css` (`--violet`, `--pink`, `--cyan`)

### Writing a post

Add a Markdown file to `content/posts/`. The file name becomes the URL (`my-post.md` → `/blog/my-post`):

```md
---
title: "Post title"
date: 2026-12-01
description: "One-line summary for listings and social previews."
tags:
  - databricks
draft: false
---

Post body in Markdown…
```

Posts with `draft: true` are not published. Push to `main` and Vercel deploys.

## Local development

Requires Node 20.9+.

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build
npm start            # serve the build
npm run lint && npm run format:check
```

## Subdomains

Every section lives in this repo and can be served on its own subdomain:

| Section      | Page                | Subdomain                      |
| ------------ | ------------------- | ------------------------------ |
| Blog         | `app/blog/`         | `blog.sanathpabba.com`         |
| Apps         | `app/apps/`         | `apps.sanathpabba.com`         |
| Databricks   | `app/databricks/`   | `databricks.sanathpabba.com`   |
| AI Lab       | `app/ai/`           | `ai.sanathpabba.com`           |
| Architecture | `app/architecture/` | `architecture.sanathpabba.com` |
| Mentoring    | `app/mentoring/`    | `mentoring.sanathpabba.com`    |
| Advisory     | `app/advisory/`     | `advisory.sanathpabba.com`     |

- The list lives in `lib/subdomains.ts`. It drives the cube launcher (bottom-right of every page), the home page grid and the sitemap.
- `proxy.ts` rewrites `<section>.sanathpabba.com/...` to `/<section>/...`, and redirects main-site pages (e.g. `ai.sanathpabba.com/about`) to `sanathpabba.com`.
- Until DNS is set up, links use paths (`/ai`, `/apps`…). Set `NEXT_PUBLIC_USE_SUBDOMAINS=true` in Vercel to switch links to the subdomains.
- Locally, `http://ai.localhost:3000` (any section) shows the subdomain version in Chrome, Edge and Firefox.

To add a section: add it to `SUBDOMAINS` in `lib/subdomains.ts`, give it an icon in `components/SubdomainIcon.tsx`, and create `app/<slug>/page.tsx`.

## Deployment (Vercel)

1. Import this repo at [vercel.com/new](https://vercel.com/new). Vercel detects Next.js; no settings needed.
2. In **Settings → Domains**, add `sanathpabba.com`, `www.sanathpabba.com`, and each section subdomain (`blog.`, `apps.`, `databricks.`, `ai.`, `architecture.`, `mentoring.`, `advisory.`).
3. At your domain registrar, add the records Vercel shows, typically:

   | Type  | Name                                                                                          | Value                  |
   | ----- | --------------------------------------------------------------------------------------------- | ---------------------- |
   | A     | `@`                                                                                           | `76.76.21.21`          |
   | CNAME | `www`                                                                                         | `cname.vercel-dns.com` |
   | CNAME | `blog`, `apps`, `databricks`, `ai`, `architecture`, `mentoring`, `advisory` (one record each) | `cname.vercel-dns.com` |

   Remove any old records for those names (for example a parking page).

4. Once the subdomains show **Valid Configuration** in Vercel, add the environment variable `NEXT_PUBLIC_USE_SUBDOMAINS=true` (Production) and redeploy.

`www.sanathpabba.com` redirects to `sanathpabba.com` (see `vercel.json`). Every push to `main` deploys to production, and every pull request gets a preview URL.
