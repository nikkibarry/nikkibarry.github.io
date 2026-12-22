# Nikki Barry's Personal Site

A personal portfolio for Nikki Barry, Senior Software Engineer. It is a static [Astro](https://docs.astro.build) site, published to GitHub Pages at https://nikkibarry.github.io.

The site will have one page with these sections: Hero, About, Experience, Skills, Education and certifications, and Contact. Content comes from Nikki's resume and Credly profile.

## Commands

Run these from the project root. Node 22.23.4 or newer is required.

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the dev server at `http://localhost:4321` |
| `npm run build` | Build the site into `dist/` |
| `npm run preview` | Preview the built site |
| `npm test` | Run the Vitest tests |
| `npm run sync:credly` | Refresh badge data and images from Credly |

## Deployment

Pushing to `mainline` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages. The site is also rebuilt every Monday at 06:00 UTC, because badge "Valid until" and "Expired" text is worked out at build time. Pull requests run `.github/workflows/ci.yml` (tests and build).

## Workflow

Work happens one step at a time, one GitHub issue per step:

1. Create a feature branch named `feature/<issue>-<name>` from `mainline`.
2. Make the change, update this README if anything above changed, and run `npm test` and `npm run build`.
3. Commit with the title `[Issue #N] Summary` (50 characters or fewer), push the branch and open a pull request that says `Closes #N`.

## Status

The site is being built in steps, tracked in the "Personal site" GitHub project.

- [x] Project setup: package name, sitemap integration, `tsx` for scripts
- [x] Content data: experience, skills, education and profile data files
- [x] Date helpers: locale-aware month and badge validity formatting, weekly rebuild
- [x] Credly sync: `npm run sync:credly` fetches badge data and images
- [x] Layout, theme and styles: Catppuccin dark and light themes, base layout
- [ ] Components and page
- [ ] Page tests
- [ ] SEO and assets
- [ ] Content review
- [ ] Verification
- [ ] Release
- [ ] Follow-up: light/dark toggle

## Credits

- Colors: [Catppuccin](https://github.com/catppuccin/catppuccin) Macchiato and Latte palettes (MIT License, Copyright (c) 2021 Catppuccin), with a pink accent.
- Built with [Astro](https://astro.build).
