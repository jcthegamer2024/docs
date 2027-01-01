export const branding = {
  title: 'UEIA Docs',
  description: 'Documentation for Minecraft plugins.',
  repository: 'https://github.com/jcthegamer2024/docs',
};

export const spaces = [
  { slug: 'nexoutilities', title: 'NexoUtilities', shortName: 'NU' },
  { slug: 'catenarywizard', title: 'CatenaryWizard', shortName: 'CW' },
  { slug: 'tunnelwizard', title: 'TunnelWizard', shortName: 'TW' },
  { slug: 'dialogengine', title: 'DialogWizard', shortName: 'DW' },
];

export const homeSpace = { slug: '', title: 'All plugins', shortName: 'PL' };

export function docsUrl(slug = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + (slug ? `/${slug}/` : '/');
}

export function spaceForPage(id) {
  return spaces.find(({ slug }) => id === slug || id.startsWith(slug + '/')) ?? homeSpace;
}

const importedNavigation = {
  "tunnelwizard": [
    {
      "slug": "tunnelwizard/installation",
      "label": "Installation and Compatibility"
    },
    {
      "slug": "tunnelwizard/usage",
      "label": "Usage"
    },
    {
      "slug": "tunnelwizard/commands",
      "label": "Commands and Permissions"
    },
    {
      "slug": "tunnelwizard/configuration",
      "label": "Configuration and Clearance"
    },
    {
      "slug": "tunnelwizard/limitations",
      "label": "Limitations"
    }
  ],
  "nexoutilities": [
    {
      "slug": "nexoutilities/installation",
      "label": "Installation"
    },
    {
      "slug": "nexoutilities/configuration",
      "label": "Configuration"
    },
    {
      "slug": "nexoutilities/directional-blocks",
      "label": "Directional Blocks"
    },
    {
      "slug": "nexoutilities/stringblock-breaking-speed",
      "label": "StringBlock Breaking Speed"
    },
    {
      "slug": "nexoutilities/jade-nexo-bridge",
      "label": "JadeNexo Bridge"
    },
    {
      "slug": "nexoutilities/bettermodel-furniture",
      "label": "BetterModel Furniture"
    },
    {
      "slug": "nexoutilities/carpentry-model-overrides",
      "label": "Carpentry Model Overrides"
    },
    {
      "slug": "nexoutilities/furniture-block-hitboxes",
      "label": "Slab Hitboxes for Furniture"
    },
    {
      "slug": "nexoutilities/launch-pads",
      "label": "Launch Pads"
    },
    {
      "slug": "nexoutilities/allocation-checker",
      "label": "Allocation reports"
    },
    {
      "slug": "nexoutilities/commands",
      "label": "Commands and Permissions"
    }
  ],
  "catenarywizard": [
    {
      "slug": "catenarywizard/installation",
      "label": "Installation"
    },
    {
      "slug": "catenarywizard/quick-start",
      "label": "Quick Start"
    },
    {
      "slug": "catenarywizard/map-editor",
      "label": "Map Editor"
    },
    {
      "slug": "catenarywizard/connecting-sections",
      "label": "Connecting Sections"
    },
    {
      "slug": "catenarywizard/dual-tracks",
      "label": "Dual Tracks"
    },
    {
      "slug": "catenarywizard/tc-coasters",
      "label": "TC-Coasters Integration"
    },
    {
      "slug": "catenarywizard/editing-recovery",
      "label": "Editing and Recovery"
    },
    {
      "slug": "catenarywizard/fixture-model-replacement",
      "label": "Fixture Model Replacement"
    },
    {
      "slug": "catenarywizard/fixture-movement",
      "label": "Fixture Movement"
    },
    {
      "slug": "catenarywizard/support-styles",
      "label": "Support Styles"
    },
    {
      "slug": "catenarywizard/model-variants",
      "label": "Adding Wire and Pole Models"
    },
    {
      "slug": "catenarywizard/model-calibration",
      "label": "Model Calibration"
    },
    {
      "slug": "catenarywizard/display-clipping",
      "label": "Display Clipping and LOD"
    },
    {
      "slug": "catenarywizard/commands",
      "label": "Commands and Permissions"
    }
  ]
};

export const sidebar = [
  { label: homeSpace.title, items: [{ slug: 'index', label: 'Overview' }] },
  ...spaces.map(({ slug, title, groups = [] }) => ({
    label: title,
    items: [
      { slug, label: 'Overview' },
      ...groups,
      ...(importedNavigation[slug] ?? [{ label: 'Guides', items: [{ autogenerate: { directory: slug + '/guides' } }] }]),
    ],
  })),
];
