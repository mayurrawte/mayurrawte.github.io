// Lists, numbers and links live here. Prose lives in its own section.

export const profiles = {
  medium: 'https://medium.com/@rawte.mayur',
  pexels: 'https://www.pexels.com/@mayur-rawte/',
  photoInstagram: 'https://instagram.com/rawhgir',
  shipthis: 'https://shipthis.co',
};

export const searouteDemo = 'https://mayurrawte.is-a.dev/searoute-ts/';
export const npmDownloads = '100k+';
export const searouteDownloads = '95k+';

export const ticker = ['Freight software', 'Open source', 'Sea routes', 'Rail routes', 'Android apps', 'Photography', 'Psychology'];

// Exactly three: on a wide screen they fill the row beside the searoute tile.
export const quick = [
  { text: '37 packages on npm', tone: 'bg-white' },
  { text: '13M+ photo views', tone: 'bg-sun' },
  { text: 'At Shipthis since 2017', tone: 'bg-lilac' },
];

// The first link of each project is also where its name points.
export const projects = [
  {
    name: 'searoute-ts',
    blurb: 'The shortest sea route between any two points on Earth. Close a canal, set a ship’s draught, and get the distance, days at sea and CO₂.',
    chips: [`${searouteDownloads} downloads a month`, 'TypeScript'],
    links: [
      { label: 'Try the demo', url: searouteDemo },
      { label: 'GitHub', url: 'https://github.com/mayurrawte/searoute-ts' },
      { label: 'npm', url: 'https://www.npmjs.com/package/searoute-ts' },
    ],
  },
  {
    name: 'Teamsly',
    blurb: 'An open-source, keyboard-first client for Microsoft Teams, with AI summaries, voice rooms and an MCP server.',
    chips: ['Graph API', 'Homebrew'],
    links: [
      { label: 'teamsly.app', url: 'https://teamsly.app' },
      { label: 'GitHub', url: 'https://github.com/mayurrawte/teamsly' },
    ],
  },
  {
    name: 'Lit Pigeon',
    blurb: 'A drag-and-drop email editor built with web components. It works with React, Vue, Angular and Svelte, and exports clean MJML and HTML.',
    chips: ['Web components', 'MIT'],
    links: [
      { label: 'Website', url: 'https://lit-pigeon.wearesnx.studio/' },
      { label: 'GitHub', url: 'https://github.com/snxstudio/lit-pigeon' },
    ],
  },
  {
    name: 'railroute-ts',
    blurb: 'Shortest rail routes over the OpenStreetMap network, for Europe, India, North America and China. The sibling of searoute-ts.',
    chips: ['TypeScript', 'GeoJSON'],
    links: [
      { label: 'Try the demo', url: 'https://openfreightroutes.github.io/railroutes/' },
      { label: 'GitHub', url: 'https://github.com/openfreightroutes/railroutes' },
    ],
  },
  {
    name: 'mcp-elements',
    blurb: 'UI components for apps that host MCP servers: OAuth consent, tool-call cards and scope inspectors, for React, Angular and Vue.',
    chips: ['MCP', 'Copy-paste source'],
    links: [
      { label: 'Website', url: 'https://mcp-elements.wearesnx.studio' },
      { label: 'GitHub', url: 'https://github.com/mcp-elements/ui' },
    ],
  },
  {
    name: 'Fitdash',
    blurb: 'A calm Health Connect dashboard for Android. Readiness, sleep and activity on one page.',
    chips: ['Android', 'On Google Play'],
    links: [
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=app.fitdash' },
      { label: 'About the app', url: 'https://mayurrawte.is-a.dev/fitdash/' },
    ],
  },
  {
    name: 'SchoolKitab',
    blurb: 'Fees, attendance and exams for small private schools in India, with UPI payments and a parent app.',
    chips: ['SaaS', 'SNX Studio'],
    links: [{ label: 'schoolkitab.wearesnx.studio', url: 'https://schoolkitab.wearesnx.studio/' }],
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

// `cell` places the photo in the tile grid and `pos` says which part of it to keep in view.
// The five photos and the summary tile fill two rows on a wide screen: 6+3+3, then 3+3+6.
export const photos = [
  { id: 10979606, caption: 'A sun that has decided', place: 'Goa · 2022', w: 1100, h: 733, cell: 'col-span-2 aspect-[3/2] md:col-span-6 md:row-span-3', pos: 'object-center' },
  { id: 14237553, caption: 'Mahabodhi, in late light', place: 'Bodh Gaya · 2022', w: 600, h: 900, cell: 'aspect-[4/5] md:col-span-3 md:row-span-3', pos: 'object-bottom' },
  { id: 11230739, caption: 'A red singleton', place: 'Pune · 2022', w: 600, h: 900, cell: 'aspect-[4/5] md:col-span-3 md:row-span-3', pos: 'object-bottom' },
  { id: 9456594, caption: 'Statue, breathing', place: 'Hyderabad · 2021', w: 600, h: 900, cell: 'aspect-[4/5] md:col-span-3 md:row-span-2', pos: 'object-[50%_78%]' },
  { id: 9305430, caption: 'Moon, mid-blink', place: 'Bengaluru · 2021', w: 600, h: 900, cell: 'aspect-[4/5] md:col-span-3 md:row-span-2', pos: 'object-center' },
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
  { label: 'Recognised', value: 'Smart India Hackathon finalist · Mentor of the ELIOT team, second runner-up at Kurnool, Smart India Hackathon 2018' },
  { label: 'Published', value: 'IJCA Vol 171 No 2, “Smart Prepaid Energy Meter based on Internet of Things”, 2017' },
];

export const email = 'rawte.mayur@gmail.com';

export const elsewhere = [
  { label: 'GitHub', url: 'https://github.com/mayurrawte' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/mayurrawte' },
  { label: 'npm', url: 'https://www.npmjs.com/~rawtemayur' },
  { label: 'Medium', url: profiles.medium },
  { label: 'Pexels', url: profiles.pexels },
  { label: 'Instagram', url: 'https://instagram.com/thepsygeek' },
  { label: 'X', url: 'https://x.com/MayurRawte' },
];
