import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import { spaceForPage } from './docs.config.mjs';

export const onRequest = defineRouteMiddleware(({ locals }) => {
  const route = locals.starlightRoute;
  const space = spaceForPage(route.id);
  const group = route.sidebar.find((entry) => entry.type === 'group' && entry.label === space.title);
  if (group?.type !== 'group') return;

  route.sidebar = group.entries;

  // Starlight computes pagination before route middleware. Drop links across
  // spaces while honoring explicit frontmatter destinations.
  function containsLink(entries: typeof route.sidebar, href: string): boolean {
    return entries.some((entry) =>
      entry.type === 'group' ? containsLink(entry.entries, href) : entry.href === href,
    );
  }

  for (const direction of ['prev', 'next'] as const) {
    const link = route.pagination[direction];
    const setting = route.entry.data[direction];
    const explicitLink = typeof setting === 'object' && setting.link;
    if (link && !explicitLink && !containsLink(route.sidebar, link.href)) {
      route.pagination[direction] = undefined;
    }
  }
});
