export const branding = {
  title: 'UEIA Docs',
  description: 'Documentation for Minecraft plugins.',
  repository: 'https://github.com/jcthegamer2024/docs',
};

export const spaces = [
  { slug: 'nexoutilities', title: 'NexoUtilities', shortName: 'NU' },
  { slug: 'catenarywizard', title: 'CatenaryWizard', shortName: 'CW' },
  { slug: 'tunnelwizard', title: 'TunnelWizard', shortName: 'TW' },
  { slug: 'dialogengine', title: 'DialogEngine', shortName: 'DE' },
];

export const homeSpace = { slug: '', title: 'All plugins', shortName: 'PL' };

export function docsUrl(slug = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + (slug ? `/${slug}/` : '/');
}

export function spaceForPage(id) {
  return spaces.find(({ slug }) => id === slug || id.startsWith(slug + '/')) ?? homeSpace;
}

export const sidebar = [
  { label: homeSpace.title, items: [{ slug: 'index', label: 'Overview' }] },
  ...spaces.map(({ slug, title, groups = [] }) => ({
    label: title,
    items: [
      { slug, label: 'Overview' },
      ...groups,
      { label: 'Guides', items: [{ autogenerate: { directory: slug + '/guides' } }] },
    ],
  })),
];
