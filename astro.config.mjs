import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { branding, sidebar } from './src/docs.config.mjs';

export default defineConfig({
  site: process.env.ASTRO_SITE || 'https://jcthegamer2024.github.io',
  base: process.env.ASTRO_BASE || '/',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: branding.title,
      description: branding.description,
      logo: { src: './src/assets/mark.svg', alt: '' },
      social: [{ icon: 'github', label: 'GitHub', href: branding.repository }],
      sidebar,
      customCss: ['./src/styles/docs.css'],
      components: {
        Header: './src/components/Header.astro',
        Sidebar: './src/components/Sidebar.astro',
      },
      routeMiddleware: ['./src/space-navigation.ts'],
      expressiveCode: {
        plugins: [{
          name: 'Code language labels',
          hooks: {
            postprocessAnalyzedCode: ({ codeBlock }) => {
              const { language, props } = codeBlock;
              if (language && language !== 'text' && props.frame !== 'none') {
                props.title ??= language;
              }
            },
          },
        }],
        styleOverrides: {
          borderRadius: 'var(--docs-radius)',
          borderColor: 'var(--docs-border)',
          codeFontSize: '0.875rem',
          frames: {
            frameBoxShadowCssValue: 'none',
            editorActiveTabBackground: 'var(--docs-subtle)',
            editorActiveTabForeground: 'var(--docs-muted)',
            editorTabBarBackground: 'var(--docs-subtle)',
            terminalTitlebarBackground: 'var(--docs-subtle)',
            terminalTitlebarForeground: 'var(--docs-muted)',
            terminalTitlebarDotsOpacity: '0',
          },
        },
      },
    }),
  ],
});
