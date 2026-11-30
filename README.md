# sanathpabba.com

Source for [sanathpabba.com](https://sanathpabba.com): my personal site and blog. Built with [Astro](https://astro.build/) on the [AstroPaper](https://github.com/satnaing/astro-paper) theme, deployed on [Vercel](https://vercel.com/).

## Domains

| Domain                       | What it serves                                  | Where it lives                 |
| ---------------------------- | ----------------------------------------------- | ------------------------------ |
| `sanathpabba.com`            | Home page, about, blog                          | This repo (Vercel project)     |
| `www.sanathpabba.com`        | Redirects to `sanathpabba.com`                  | This repo (`vercel.json`)      |
| `blog.sanathpabba.com`       | Redirects to `sanathpabba.com/posts/`           | This repo (`vercel.json`)      |
| `apps.sanathpabba.com`       | Apps and experiments (planned)                  | Separate repo + Vercel project |
| `databricks.sanathpabba.com` | Databricks guides, demos and projects (planned) | Separate repo + Vercel project |

When a planned subdomain goes live, set `live: true` for it in `src/pages/index.astro` so the home page links to it.

## Local development

Requires Node 22.23+ and pnpm (`corepack enable` installs the version pinned in `package.json`).

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # type-check, build to dist/, build the search index
pnpm preview    # serve dist/
pnpm lint && pnpm format:check
```

## Writing a post

Add a Markdown or MDX file to `src/content/posts/`:

```md
---
pubDatetime: 2026-12-01T09:00:00-05:00
title: "Post title"
description: "One-line summary used in listings and social previews."
tags:
  - databricks
draft: false
---

Post body…
```

Push to `main` and Vercel deploys it. `draft: true` keeps a post out of the build.

## Configuration

- Site settings, social links and features: `astro-paper.config.ts`
- About page: `src/content/pages/about.md`
- Home page: `src/pages/index.astro`
- Colours: `src/styles/theme.css`
- Analytics or extra `<head>` tags: `src/custom/`

## Deployment (Vercel)

1. On [vercel.com/new](https://vercel.com/new), import `sanathpabba/sanathpabba.com`. Vercel picks up the settings in `vercel.json`; no environment variables are needed.
2. In the project, go to **Settings → Domains** and add `sanathpabba.com`, `www.sanathpabba.com` and `blog.sanathpabba.com`.
3. At your domain registrar, add the DNS records Vercel shows. They are normally:

   | Type  | Name   | Value                  |
   | ----- | ------ | ---------------------- |
   | A     | `@`    | `76.76.21.21`          |
   | CNAME | `www`  | `cname.vercel-dns.com` |
   | CNAME | `blog` | `cname.vercel-dns.com` |

   Use the exact values Vercel displays if they differ. Remove any old `A`/`CNAME` records for those names (for example the registrar's parking page).

Every push to `main` deploys to production, and every pull request gets a preview URL.

### Adding a subdomain later

1. Create the new project (for example `apps`) in its own repo and import it into Vercel.
2. In that project, add the domain `apps.sanathpabba.com`.
3. At the registrar, add `CNAME apps → cname.vercel-dns.com`.

## License

The AstroPaper theme code is MIT licensed (see `LICENSE`). Post content © Sanath Pabba.
