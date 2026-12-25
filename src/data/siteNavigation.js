export const EMPLOYER_NAV_GROUPS = [
  {
    groupLabel: 'Hiring types',
    items: [
      {
        label: 'Permanent',
        description: 'Full-time hires for long-term team growth.',
        to: '/employers/permanent',
      },
      {
        label: 'Temporary',
        description: 'Short-term support for seasonal or cover needs.',
        to: '/employers/temporary',
      },
      {
        label: 'Contract',
        description: 'Skilled specialists for defined project timelines.',
        to: '/employers/contract',
      },
    ],
  },
  {
    groupLabel: 'Scale and project hiring',
    items: [
      {
        label: 'Project-Based Staffing',
        description: 'Dedicated squads built around milestone deliverables.',
        to: '/employers/project-based-staffing',
      },
      {
        label: 'Volume / Bulk Hiring',
        description: 'High-speed hiring drives across cities and shifts.',
        to: '/employers/volume-bulk-hiring',
      },
      {
        label: 'Campus and Fresher Hiring',
        description: 'Structured graduate programmes from colleges across India.',
        to: '/employers/campus-fresher-hiring',
      },
      {
        label: 'Global and Offshore Hiring',
        description: 'Cross-border remote teams and GCC build-outs.',
        to: '/employers/global-offshore-hiring',
      },
    ],
  },
];

export const MAIN_NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Employers', to: '/employers', hasMenu: true },
  { label: 'Jobs', to: '/jobs' },
  { label: 'Contact', to: '/contact' },
];

export const SITEMAP_SECTIONS = [
  {
    title: 'Main Pages',
    links: [
      { label: 'Home', to: '/' },
      { label: 'About Sichara', to: '/about' },
      { label: 'Employers', to: '/employers' },
      { label: 'Jobs', to: '/jobs' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    title: 'Employer Solutions',
    links: [
      { label: 'Permanent Hiring', to: '/employers/permanent' },
      { label: 'Temporary Staffing', to: '/employers/temporary' },
      { label: 'Contract Staffing', to: '/employers/contract' },
      { label: 'Project-Based Staffing', to: '/employers/project-based-staffing' },
      { label: 'Volume / Bulk Hiring', to: '/employers/volume-bulk-hiring' },
      { label: 'Campus and Fresher Hiring', to: '/employers/campus-fresher-hiring' },
      { label: 'Global and Offshore Hiring', to: '/employers/global-offshore-hiring' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', to: '/privacy-policy' },
      { label: 'Terms & Conditions', to: '/terms' },
    ],
  },
];
