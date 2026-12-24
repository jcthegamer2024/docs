# UEIA Docs

This Astro Starlight site contains the documentation for NexoUtilities, CatenaryWizard, TunnelWizard and DialogEngine.

## Local development

Use Node.js 26, which also runs the deployment build.

```sh
npm ci
npm run dev -- --background
npm run build
npm run preview
```

Use `npm run astro -- dev stop` to stop the background server. Search is available in the production preview after the build generates the Pagefind index.

## Adding documentation

Register a plugin in [src/docs.config.mjs](src/docs.config.mjs) with a unique `slug`, `title` and `shortName`. Add `src/content/docs/<slug>/index.md` and place guide pages in the corresponding `guides/` directory. The selector, sidebar and home links use the same registration. Use a plugin’s optional `groups` array for additional [Starlight sidebar groups](https://starlight.astro.build/guides/sidebar/) with explicit links or autogeneration.

Set page labels, order and icons in Markdown or MDX frontmatter. The theme supplies `home`, `book` and `file` icons.

```yaml
---
title: Getting started
description: A summary for search and link previews.
sidebar:
  label: Getting started
  order: 1
  attrs:
    data-icon: book
---
```

Use Starlight’s `note`, `tip`, `caution` and `danger` directives for information, success, warning and danger messages. Import cards and tabs from `@astrojs/starlight/components` in MDX. Use `<details><summary>…</summary>…</details>` for expandable sections. Fenced code blocks use Expressive Code for highlighting, language labels and copy buttons. Set `title="filename.yml"` after the fence language to display a filename.

Edit the branding in [src/docs.config.mjs](src/docs.config.mjs), the logo and favicon in `src/assets/mark.svg` and `public/favicon.svg`, and the palette and layout variables in [src/styles/docs.css](src/styles/docs.css).

## GitHub Pages

In the repository’s **Settings → Pages**, select **GitHub Actions** as the source. The workflow deploys on pushes to `main` and supports manual runs from the Actions tab. For a custom domain, configure the domain in Pages settings and set the DNS records GitHub specifies. The workflow reads the origin and base path from Pages metadata.

To reproduce a project Pages build locally, set the site origin and repository base.

```sh
ASTRO_SITE=https://jcthegamer2024.github.io ASTRO_BASE=/docs npm run build
ASTRO_SITE=https://jcthegamer2024.github.io ASTRO_BASE=/docs npm run preview
```

For a custom domain served at its root, set `ASTRO_SITE` to that domain’s HTTPS origin and `ASTRO_BASE=/`.
