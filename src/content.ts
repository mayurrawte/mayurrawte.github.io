// Lists, numbers and links live here. Prose lives in its own section.

export const profiles = {
  github: 'https://github.com/mayurrawte',
  linkedin: 'https://www.linkedin.com/in/mayurrawte',
  npm: 'https://www.npmjs.com/~rawtemayur',
  medium: 'https://medium.com/@rawte.mayur',
  pexels: 'https://www.pexels.com/@mayur-rawte/',
  instagram: 'https://instagram.com/thepsygeek',
  photoInstagram: 'https://instagram.com/rawhgir',
  x: 'https://x.com/MayurRawte',
  shipthis: 'https://shipthis.co',
};

export const searouteDemo = 'https://mayurrawte.is-a.dev/searoute-ts/';

export const stats = [
  { value: '2017', label: 'At Shipthis since, from founding engineer to CTO' },
  { value: '100k+', label: 'npm downloads a month for searoute-ts' },
  { value: '37', label: 'Packages published on npm' },
  { value: '13M+', label: 'Views of my photographs on Pexels' },
];

export interface Project {
  name: string;
  blurb: string;
  chips: string[];
  links: { label: string; url: string }[];
}

export const featured: Project = {
  name: 'searoute-ts',
  blurb:
    'The shortest sea route between any two points on Earth. Close a canal, set a ship’s draught, and get the distance, days at sea and CO₂.',
  chips: ['100k+ downloads a month', 'TypeScript'],
  links: [
    { label: 'Try the demo', url: searouteDemo },
    { label: 'GitHub', url: 'https://github.com/mayurrawte/searoute-ts' },
    { label: 'npm', url: 'https://www.npmjs.com/package/searoute-ts' },
  ],
};

export const projects: Project[] = [
  {
    name: 'Teamsly',
    blurb:
      'An open-source, keyboard-first client for Microsoft Teams, with AI summaries, voice rooms and an MCP server.',
    chips: ['Graph API', 'Homebrew'],
    links: [
      { label: 'teamsly.app', url: 'https://teamsly.app' },
      { label: 'GitHub', url: 'https://github.com/mayurrawte/teamsly' },
    ],
  },
  {
    name: 'Lit Pigeon',
    blurb:
      'A drag-and-drop email editor built with web components. It works with React, Vue, Angular and Svelte, and exports clean MJML and HTML.',
    chips: ['Web components', 'MIT'],
    links: [
      { label: 'Website', url: 'https://lit-pigeon.wearesnx.studio/' },
      { label: 'GitHub', url: 'https://github.com/snxstudio/lit-pigeon' },
    ],
  },
  {
    name: 'railroute-ts',
    blurb:
      'Shortest rail routes over the OpenStreetMap network, for Europe, India, North America and China. The sibling of searoute-ts.',
    chips: ['TypeScript', 'GeoJSON'],
    links: [
      { label: 'Try the demo', url: 'https://openfreightroutes.github.io/railroutes/' },
      { label: 'GitHub', url: 'https://github.com/openfreightroutes/railroutes' },
    ],
  },
  {
    name: 'mcp-elements',
    blurb:
      'UI components for apps that host MCP servers: OAuth consent, tool-call cards and scope inspectors, for React, Angular and Vue.',
    chips: ['MCP', 'Copy-paste source'],
    links: [
      { label: 'Website', url: 'https://mcp-elements.wearesnx.studio' },
      { label: 'GitHub', url: 'https://github.com/mcp-elements/ui' },
    ],
  },
];

export const smaller = [
  { name: 'SherlockQA', blurb: 'A GitHub Action that reviews every pull request with AI.', url: 'https://github.com/marketplace/actions/sherlockqa-ai' },
  { name: 'angular-setup', blurb: 'A GitHub Action that installs the Angular CLI at the version you ask for.', url: 'https://github.com/marketplace/actions/angular-setup' },
  { name: 'Nx Affected Projects', blurb: 'A GitHub Action that lists the apps and libraries a change touched, ready for a CI matrix.', url: 'https://github.com/marketplace/actions/nx-affected-projects' },
  { name: 'httpx-debug', blurb: 'Turns a failing httpx request into a curl command you can paste, with secrets removed.', url: 'https://pypi.org/project/httpx-debug/' },
  { name: 'searoute-go', blurb: 'A Go port of searoute-ts on the same Eurostat sea network.', url: 'https://github.com/openfreightroutes/searoute-go' },
  { name: 'capacitor-scanner', blurb: 'A fast barcode and QR scanner for Capacitor apps, tuned for shipping labels.', url: 'https://github.com/snxstudio/capacitor-scanner' },
];

export const fitdash: Project = {
  name: 'Fitdash',
  blurb:
    'A calm Health Connect dashboard for Android. Readiness, sleep and activity on one page.',
  chips: ['Android', 'On Google Play'],
  links: [
    { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=app.fitdash' },
    { label: 'About the app', url: 'https://mayurrawte.is-a.dev/fitdash/' },
  ],
};

export const schooldesk: Project = {
  name: 'SchoolDesk',
  blurb:
    'Fees, attendance and exams for small private schools in India, with UPI payments and a parent app.',
  chips: ['SaaS', 'SNX Studio'],
  links: [{ label: 'schooldesk.wearesnx.studio', url: 'https://schooldesk.wearesnx.studio/' }],
};

// `cell` places the photo in the grid; `w` and `h` are its size there in CSS pixels.
// `focusY` moves the crop down the picture (0 is the top, 1 the bottom).
export const photos: { id: number; caption: string; place: string; cell: string; w: number; h: number; focusY?: number }[] = [
  { id: 10979606, caption: 'A sun that has decided', place: 'Goa · 2022', cell: 'col-span-2', w: 540, h: 360 },
  { id: 14237553, caption: 'Mahabodhi, in late light', place: 'Bodh Gaya · 2022', cell: 'md:row-span-2', w: 270, h: 600 },
  { id: 11230739, caption: 'A red singleton', place: 'Pune · 2022', cell: 'md:row-span-2', w: 270, h: 600 },
  { id: 9456594, caption: 'Statue, breathing', place: 'Hyderabad · 2021', cell: '', w: 270, h: 270, focusY: 0.72 },
  { id: 9305430, caption: 'Moon, mid-blink', place: 'Bengaluru · 2021', cell: '', w: 270, h: 270 },
];

export const photoSummary = '102 photographs, viewed more than 13 million times.';

export const articles = [
  {
    title: 'What happens inside a sea-routing library when you close the Suez Canal',
    date: 'Oct 2026',
    tag: 'Engineering',
    url: 'https://medium.com/@rawte.mayur/what-happens-inside-a-sea-routing-library-when-you-close-the-suez-canal-012ec2ea129b',
  },
  {
    title: 'AI Isn’t Here to Replace Developers. It’s Here to Replace the Stuff We Secretly Hate Doing.',
    date: 'Feb 2026',
    tag: 'Engineering',
    url: 'https://medium.com/@rawte.mayur/ai-isnt-here-to-replace-developers-it-s-here-to-replace-the-stuff-we-secretly-hate-doing-9272a50c1c4a',
  },
  {
    title: 'Too much positivity is bad for your mental health',
    date: 'Apr 2020',
    tag: 'Psychology',
    url: 'https://medium.com/@rawte.mayur/too-much-positivity-is-bad-for-your-mental-health-d8ef850fd247',
  },
  {
    title: 'Mind, Me, and a Routine',
    date: 'Apr 2020',
    tag: 'Psychology',
    url: 'https://medium.com/@rawte.mayur/mind-me-and-a-routine-ea218c8a8fac',
  },
  {
    title: 'It’s not all about happiness.',
    date: 'Feb 2020',
    tag: 'Psychology',
    url: 'https://medium.com/@rawte.mayur/its-not-all-about-happiness-9dc02e684909',
  },
];

export const facts = [
  { label: 'Role', value: 'CTO at Shipthis, founding engineer since 2017' },
  { label: 'Based', value: 'Bengaluru, India' },
  { label: 'Studied', value: 'B.E. Information Technology · M.A. Psychology (IGNOU)' },
  { label: 'Recognised', value: 'Best IoT Solution, Ministry of Power & Coal · Smart India Hackathon finalist' },
  { label: 'Published', value: 'IJCA Vol 171 No 2, “Smart Prepaid Energy Meter based on Internet of Things”, 2017' },
];

export const email = 'rawte.mayur@gmail.com';

export const elsewhere = [
  { label: 'GitHub', url: profiles.github },
  { label: 'LinkedIn', url: profiles.linkedin },
  { label: 'npm', url: profiles.npm },
  { label: 'Medium', url: profiles.medium },
  { label: 'Pexels', url: profiles.pexels },
  { label: 'Instagram', url: profiles.instagram },
  { label: 'X', url: profiles.x },
];
