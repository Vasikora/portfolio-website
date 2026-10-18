# Vasilisa Tarasenko — Astro Portfolio

The public Astro source for Vasilisa Tarasenko's electrical engineering portfolio. The site combines a light, accessible editorial design with verified embedded-systems work, engineering process, technical skills, personal background, education, and internship goals.

**Live website:** [vasikora.github.io](https://vasikora.github.io/)

The repository is named `vasikora.github.io` so GitHub Pages serves the portfolio at the root address. The previous `/portfolio-website/` link redirects to the homepage.

## Projects presented

- Raspberry Pi Pico 2 Air Quality Event Monitor — validated prototype with recorded state-transition evidence
- Raspberry Pi Pico 2 Smart Desk Presence Monitor — clearly labeled in-development project with verified platform bring-up

Projects without sufficient records or a contribution history that Vasilisa can confidently explain are intentionally omitted.

## Local development

```bash
pnpm install
pnpm dev
```

Validate and build the static site:

```bash
pnpm check
pnpm build
```

The GitHub Pages workflow builds the Astro project and deploys the generated static output whenever `main` changes.

This repository contains only content approved for public display. Private biography drafts and unpublished portfolio material are prepared separately and copied here intentionally when ready.
