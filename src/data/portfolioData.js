export const PROFILE = {
  name: 'Puguh Muqoddam',
  location: 'Bangkalan & Surabaya, East Java, Indonesia',
  motto: 'Menyatukan Aspirasi, Mengakselerasi Digitalisasi, Menegakkan Demokrasi',
  email: 'puguhmuqoddam151@gmail.com',
  githubUrl: 'https://github.com/Puguh-Muqoddam',
  linkedinUrl: 'https://www.linkedin.com/in/puguhmuqoddam',
  portfolioUrl: 'https://portofolio-rose-ten-34.vercel.app',
  currentRoles: [
    {
      role: 'Head of Legislation Department & Tech Lead',
      org: 'BLM FEB Universitas Airlangga',
      period: 'Jan 2026 - Present',
      domain: 'governance',
    },
    {
      role: 'Chief Executive Officer & Technical Architect',
      org: 'Mubarak Miles Tour (B2B)',
      period: 'Sep 2026 - Present',
      domain: 'economics',
    },
    {
      role: 'Bachelor of Islamic Economics (GPA 3.74 / 4.00)',
      org: 'Universitas Airlangga',
      period: 'Aug 2024 - Present',
      domain: 'engineering',
    },
  ],
  verifiedMetrics: [
    {
      value: '79',
      label: 'Statutory products indexed on JDIH BLM FEB UNAIR',
      accentVar: 'var(--color-2)',
    },
    {
      value: '52',
      label: 'Automated Vitest suites passing with zero ESLint errors',
      accentVar: 'var(--color-1)',
    },
    {
      value: 'IDR 15M',
      label: 'UNAIR Sustain Action 2026 grant secured for coastal MSMEs',
      accentVar: 'var(--color-3)',
    },
    {
      value: '1,079',
      label: 'Electronic voter records verified at 100% accuracy',
      accentVar: 'var(--color-2)',
    },
  ],
};

export const DOMAIN_META = {
  engineering: {
    id: 'engineering',
    label: 'Engineering & Edge',
    swatch: 'var(--color-1)',
    tint: 'var(--tint-1)',
  },
  governance: {
    id: 'governance',
    label: 'Legal-Tech & Governance',
    swatch: 'var(--color-2)',
    tint: 'var(--tint-2)',
  },
  economics: {
    id: 'economics',
    label: 'Commerce & Community',
    swatch: 'var(--color-3)',
    tint: 'var(--tint-3)',
  },
};

export const FLAGSHIP_SYSTEMS = [
  {
    id: 'jdih-blm-febunair',
    title: 'JDIH BLM FEB UNAIR',
    subtitle: 'Legal Documentation and Information Network (Parlemen Cakrasena 2026)',
    domain: 'governance',
    year: '2026',
    status: 'Production',
    summary:
      'Official statutory repository for the Student Legislative Body of FEB Universitas Airlangga, structured around national JDIHN metadata standards. Indexes 79 official legal instruments across 4 student laws (UU), 3 decrees (TAP), 66 internal and external decisions (SK), and 6 parliamentary reports (LP) with real-time search and agenda filtering.',
    specs: [
      { label: 'Core Stack', value: 'Next.js 16.3, React 19.2, TypeScript, Tailwind CSS v4' },
      { label: 'Data & Edge', value: 'Prisma 7, Supabase PostgreSQL, Cloudflare Workers & Hyperdrive' },
      { label: 'Safeguards', value: 'Edge AI-scraper 403 firewall, 52 Vitest tests, 0 ESLint errors' },
    ],
    tags: ['Next.js 16.3', 'React 19.2', 'TypeScript', 'Prisma 7', 'Cloudflare Hyperdrive', 'Vitest'],
    liveUrl: 'https://jdih-blm-febunair.my.id',
    liveLabel: 'Open live portal',
    repoUrl: 'https://github.com/Puguh-Muqoddam/jdih-blm-febunair',
    image: {
      src: '/images/photography/unair-campus-tower.webp',
      width: 1800,
      height: 1350,
      alt: 'Universitas Airlangga campus tower under bright blue sky and clouds in Surabaya',
      caption: 'Universitas Airlangga campus, Surabaya',
      objectPosition: '50% 42%',
    },
  },
  {
    id: 'mubarak-miles-tour',
    title: 'Mubarak Miles Tour',
    subtitle: 'B2B Religious Tourism and Group Pilgrimage Platform',
    domain: 'economics',
    year: '2026',
    status: 'Production',
    summary:
      'Commercial B2B web platform for structured Wali Songo pilgrimage groups serving Majelis Taklim, Pondok Pesantren, foundations, and schools in East Java. Built alongside executive pricing and vendor operations to automate dynamic 14 to 45 participant fleet allocation and multi-wave departure scheduling through April 2027.',
    specs: [
      { label: 'Core Stack', value: 'Next.js 16 App Router, TypeScript Strict, Tailwind CSS v4 (WCAG AA)' },
      { label: 'Data & Edge', value: 'Prisma 7, Supabase PostgreSQL, Cloudflare Workers & Hyperdrive' },
      { label: 'Security & SEO', value: 'Zero-Trust RLS, Cloudflare Turnstile, Zod 4, rate limiting, FAQPage JSON-LD' },
    ],
    tags: ['Next.js 16', 'TypeScript Strict', 'Tailwind v4', 'Supabase', 'Cloudflare Turnstile', 'Zod 4'],
    liveUrl: 'https://mubarakmilestour.com',
    liveLabel: 'Open live platform',
    repoUrl: 'https://github.com/Puguh-Muqoddam/website-MubarakMilesTour',
    image: {
      src: '/images/photography/mosque-twilight.webp',
      width: 1200,
      height: 1600,
      alt: 'White mosque and minaret photographed at twilight in East Java',
      caption: 'Mosque architecture at dusk, East Java',
      objectPosition: '50% 38%',
    },
  },
];

export const ACTIVE_SYSTEMS = [
  {
    id: 'kreiya',
    title: 'Kreiya',
    subtitle: 'Human-Made Art Commission Marketplace and Smart IP Licensing',
    domain: 'engineering',
    year: '2026',
    status: 'Prototype & PKM-K Architecture',
    summary:
      'Full-stack marketplace design and 34-page venture architecture protecting Indonesian illustrators and traditional kriya artisans. Combines slot-based milestone escrow (5% flat commission), Proof-of-Process layered file inspection (.PSD, .CLIP, .PROCREATE) aligned with UU PDP No. 27/2022, and automated SHA-256 copyright certificates under UU Hak Cipta No. 28/2014.',
    tags: ['Next.js', 'TypeScript', 'Prisma ORM', 'PostgreSQL', 'SHA-256 Licensing'],
    liveUrl: null,
    repoUrl: null,
    note: 'Private repository and academic venture prototype',
  },
  {
    id: 'tawsec-banyusangka',
    title: 'TAWSEC Banyusangka',
    subtitle: 'Coastal MSME Zero-Waste Program and E-Catalog Portal',
    domain: 'economics',
    year: '2026',
    status: 'Live & Published',
    summary:
      'Led an IDR 15,000,000 UNAIR Sustain Action 2026 grant program in Desa Banyusangka, Bangkalan. Commercialized three zero-waste fish-processing product lines (Abon Ikan Tongkol, Kerupuk Kulit Ikan, Tepung Tulang Ikan), deployed a digital e-catalog integrated with Shopee, Tokopedia, and WhatsApp Business, and evaluated training outcomes using pre/post econometric scripts in R.',
    tags: ['E-Catalog Web', 'RStudio Econometrics', 'Grant Management', 'Zero-Waste MSME'],
    liveUrl: 'https://tawsec.acses.udahhabisdomaingratis.web.id/',
    liveLabel: 'Open e-catalog',
    repoUrl: null,
    secondaryUrl: 'https://doi.org/10.55606/kreatif.v6i3.13108',
    secondaryLabel: 'Read journal DOI',
  },
  {
    id: 'jejakjetis',
    title: 'JejakJetis (Jetasjetis)',
    subtitle: 'Kampung Batik Jetis Cultural Tourism and MSME Directory',
    domain: 'economics',
    year: '2026',
    status: 'Active Build',
    summary:
      'Integrated cultural heritage portal for Kampung Batik Jetis in Sidoarjo. Pairs interactive historical site mapping via Google Maps API with a dynamic Supabase PostgreSQL CMS catalog for local batik workshops and culinary stalls, plus educational tour booking integrated with Midtrans Snap.',
    tags: ['React 19', 'TypeScript', 'Vite', 'Supabase CMS', 'Midtrans Snap', 'Google Maps API'],
    liveUrl: null,
    repoUrl: null,
    note: 'Private repository',
  },
  {
    id: 'blm-feb-unair-web',
    title: 'Portal Resmi BLM FEB UNAIR',
    subtitle: 'Student Representation Portal and Digital Bank Aspirasi',
    domain: 'governance',
    year: '2026',
    status: 'Public Repo',
    summary:
      'Lightweight student representation site providing direct student feedback intake through Bank Aspirasi, statutory archive routing, institutional FAQ documentation, and room booking guidance for FEB UNAIR student organizations.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Civic Intake'],
    liveUrl: null,
    repoUrl: 'https://github.com/Puguh-Muqoddam/blm-feb-unair-web',
  },
  {
    id: 'creative-code-tooling',
    title: 'Creative Code & Workflow Automation',
    subtitle: 'Programmatic Video, Mind-Map Visualization, and MCP Tooling',
    domain: 'engineering',
    year: '2026',
    status: 'Internal Tooling',
    summary:
      'A suite of focused developer tools built alongside primary web platforms: frame-accurate 9:16 motion graphics rendered programmatically with Remotion, an interactive D3.js sketchnote mind-map generator skill, automated LinkedIn REST API and Playwright browser workflows, and this open-source editorial portfolio.',
    tags: ['Remotion', 'D3.js', 'Playwright', 'Python', 'React', 'Vite'],
    liveUrl: 'https://portofolio-rose-ten-34.vercel.app',
    liveLabel: 'Live portfolio',
    repoUrl: 'https://github.com/Puguh-Muqoddam/portofolio',
  },
];

export const CAPABILITY_PILLARS = [
  {
    domain: 'engineering',
    title: 'Full-Stack Web & Edge Infrastructure',
    summary:
      'Designing type-safe web applications from database schema to Cloudflare edge deployment, backed by automated verification.',
    items: [
      'Next.js 16 (App Router and React Server Components), React 19, TypeScript strict mode, Tailwind CSS v4',
      'Relational data modeling and migrations with Prisma 7 and Supabase PostgreSQL',
      'Serverless deployment on Cloudflare Workers with Hyperdrive connection pooling and Turnstile protection',
      'Automated test suites with Vitest, Playwright browser workflows, and programmatic media with Remotion and D3.js',
    ],
  },
  {
    domain: 'governance',
    title: 'Legislative & Legal-Tech Governance',
    summary:
      'Translating institutional statutes, constitutional sessions, and administrative compliance into structured digital records.',
    items: [
      'Legal informatics systems following national JDIHN metadata indexing standards (79 indexed statutory records)',
      'Statutory drafting, constitutional reform sessions, parliamentary presidium leadership, and standing orders',
      'Personal data protection and intellectual property workflow alignment (UU PDP No. 27/2022 and UU Hak Cipta No. 28/2014)',
      'High-accuracy administrative operations: 50+ institutional correspondences with 100% proposal approval and 1,079 verified voter records',
    ],
  },
  {
    domain: 'economics',
    title: 'Executive Operations, Economics & Impact',
    summary:
      'Applying Islamic economic principles, structured budgeting, and empirical measurement to commercial ventures and community programs.',
    items: [
      'B2B venture management, institutional pricing models, and fleet logistics as CEO of Mubarak Miles Tour',
      'Applied pre/post and panel econometric analysis using RStudio, Gretl, and Python',
      'Competitive grant accountability (IDR 15M UNAIR Sustain Action 2026) and zero-waste MSME commercialization',
      'Program budget optimization (70% event cost reduction via concept consolidation) and KPI-CSI organizational auditing',
    ],
  },
];

export const TOOLKIT_GROUPS = [
  {
    label: 'Web, Data & Edge',
    items: [
      'TypeScript',
      'JavaScript',
      'Python',
      'Next.js 16',
      'React 19',
      'Tailwind CSS',
      'Vite',
      'PostgreSQL',
      'Prisma 7',
      'Supabase',
      'Cloudflare Workers',
      'Vercel',
    ],
  },
  {
    label: 'Testing, Analytics & Media',
    items: ['Vitest', 'Playwright', 'RStudio', 'Gretl', 'Bruno', 'Remotion', 'D3.js', 'Git & GitHub'],
  },
  {
    label: 'Operations & Documentation',
    items: ['Google Workspace', 'Microsoft 365', 'Notion', 'Figma', 'Canva', 'Antigravity', 'Claude', 'Gemini'],
  },
];

export const LEADERSHIP_GROUPS = [
  {
    id: 'mubarak-miles',
    organization: 'Mubarak Miles Tour',
    primaryRole: 'Chief Executive Officer (CEO) & Technical Architect',
    period: 'Sep 2026 - Present',
    domain: 'economics',
    highlights: [
      'Direct commercial strategy, institutional pricing models, and B2B client operations for Pesantren, Majelis Taklim, foundations, and schools.',
      'Architected and deployed mubarakmilestour.com with Next.js 16, TypeScript strict mode, Tailwind CSS v4, Prisma 7, Supabase PostgreSQL, and Cloudflare Hyperdrive.',
      'Standardized vendor cost budgeting and dynamic 14 to 45 participant fleet booking workflows.',
    ],
  },
  {
    id: 'blm-feb-unair',
    organization: 'BLM FEB UNAIR (Badan Legislatif Mahasiswa)',
    primaryRole: 'Head of Legislation Department & Tech Lead',
    period: 'Mar 2025 - Present',
    domain: 'governance',
    highlights: [
      'Head of Legislation Department & Tech Lead (Jan 2026 - Present): directed 6+ legislative work programs across 15 student organizations and architected JDIH BLM FEB UNAIR (79 legal instruments) plus Portal Resmi BLM.',
      'Presidium Sidang 1 (Aug - Nov 2026): presided over the enactment of UU No. 01/UU/BLMFEBUNAIR/VIII/2026 (UU PEMIRA) and Sidang Pleno BLM Parts 1 through 4, ratifying TAP No. 002 (Orientation), TAP No. 003 (LPPM), and 20+ official decrees.',
      'Executive Chair, Sidang Konstitusi Ormawa (2026): convened 15 FEB UNAIR student organizations to pass Konstitusi Ormawa 2026 and legally establish UKMF ARSITEK.',
      'Supervisor, Protap X Raker BEM, AD/ART BLM & BLMCLASS X INSPIRE (2025 - 2026): authored TAP No. 001 with Customer Satisfaction Survey and blind-interview instruments, standardized Code A/B legal numbering, and ran 4 parliamentary training sessions.',
      'Expert Staff of Administration Bureau (Mar - Dec 2025): processed 50+ official letters with 100% approval across 4 external-relations proposals reaching DPRD JATIM, DPD RI, MK RI, Kementerian PU, BPK RI, UI, UNPAD, UB, and UPNVJT.',
    ],
  },
  {
    id: 'ksei-acses',
    organization: 'KSEI AcSES FEB UNAIR',
    primaryRole: 'Human Resource Development Staff & Program Chair',
    period: 'Jan 2025 - Dec 2025',
    domain: 'economics',
    highlights: [
      'Sustained an 85% member retention rate continuing into the 2026 organizational period.',
      'Executive Chair, Magang With AcSES 2025: coordinated 15 interns across 3 core agendas and 5 divisions with a 100% duty completion rate.',
      'Event Staff, Break The Fast X Milad AcSES: merged two event concepts to save 70% of the anniversary fund; teaser format reused across 3 subsequent events.',
      'Event Staff, Safari Ekonomi Islam: delivered Islamic Economics literacy to 60+ high school students, raising major interest by 50% in post-survey results.',
      'Event Coordinator, AESTHEDIC (50+ participants with KSEI SEDICS UINSA) and Cover Coordinator of Equipment, FIES 2025 (10% operational cost reduction).',
    ],
  },
  {
    id: 'other-governance',
    organization: 'Grant Initiatives, Oversight Boards & Campus Operations',
    primaryRole: 'Project Leader, Supervisory Board Member & Logistics Lead',
    period: 'Oct 2024 - Aug 2026',
    domain: 'governance',
    highlights: [
      'Project Leader, UNAIR Sustain Action 2026 (TAWSEC Banyusangka, Jan - Aug 2026): secured IDR 15,000,000 in competitive funding to build 3 zero-waste coastal MSME product lines and an e-catalog platform in Bangkalan.',
      'Member of Supervisory Board, Badan Pengawas Himpunan Ekonomi Islam (Apr - Dec 2025): monitored and audited Public Relations KPI-CSI performance targets across a full governance cycle.',
      'Coordinator of Operations & Logistics, Kita Peduli 2025 at BEM UNAIR (May - Sep 2025): managed charity program logistics supporting children with cancer while cutting operational costs by 15%.',
      'Secretariat Staff, PEMIRA FEB UNAIR 2024 (Nov 2024): registered and verified 1,079 voter accounts in the faculty e-voting system with 100% accuracy.',
      'Event Staff, Acara Sahabat Pengmas 2024 at BEM UNAIR (Oct 2024): designed learning activities for 37 elementary children, increasing active participation by 50%.',
    ],
  },
];

export const EDUCATION = {
  institution: 'Universitas Airlangga',
  location: 'Surabaya, Indonesia',
  degree: 'Bachelor of Islamic Economics, Faculty of Economics and Business',
  period: 'Aug 2024 - Present',
  gpa: '3.74 / 4.00',
  certifications: [
    'English Language Proficiency Test (ELPT), Universitas Airlangga: Score 473 (Jun 2024)',
    'Basic Student Management Skills Training (LKMM-TD), FEB UNAIR',
  ],
  coursework: [
    'Fiqh Muamalah',
    'Islamic Public Finance',
    'Islamic Bank Management',
    'Islamic Monetary & Capital Markets',
    'Sharia Financial Accounting',
    'Islamic Financial Statement Analysis',
    'Applied Econometrics',
  ],
  languages: [
    { name: 'Indonesian', level: 'Native' },
    { name: 'English', level: 'Professional working (ELPT 473)' },
    { name: 'Japanese', level: 'Elementary' },
  ],
};

export const HONOURS = [
  { year: '2026', title: 'Funded Grantee, UNAIR Sustain Action 2026 (IDR 15,000,000)' },
  { year: '2025', title: 'Finalist, International Development Student Conference (IDSC) UNAIR' },
  { year: '2025', title: 'Finalist, Khatulistiwa International Scientific Paper Competition' },
  { year: '2025', title: 'Semifinalist, Management E[X]posed FEB Universitas Indonesia' },
  { year: '2025', title: '2nd Place Olympiad & 2nd Place Business Plan, Pekan Ilmiah AcSESOR FEB UNAIR' },
  { year: '2024', title: 'Semifinalist, National Business Plan Competition (NBPC) UNESA' },
];

export const PUBLICATION = {
  year: '2026',
  journal: 'Kreatif: Jurnal Pengabdian Masyarakat Nusantara, Vol. 6, No. 3, pp. 157-169',
  authors: 'Rohman, M. S., Dzikria, R. A., Muqoddam, P., et al.',
  title:
    'Peningkatan Pemahaman Kewirausahaan Ibu Rumah Tangga Nelayan melalui Pelatihan Berbasis Green Entrepreneurship di Desa Banyusangka, Bangkalan',
  doi: '10.55606/kreatif.v6i3.13108',
  doiUrl: 'https://doi.org/10.55606/kreatif.v6i3.13108',
  context:
    'Peer-reviewed community empowerment publication documenting green entrepreneurship training and quantitative pre/post comprehension gains among coastal fisherfolk households in Bangkalan.',
  image: {
    src: '/images/photography/coastal-dawn-branch.webp',
    width: 1800,
    height: 1013,
    alt: 'Calm East Java coastline at sunrise framed by a coastal tree branch',
    caption: 'East Java coastline at dawn',
  },
};

export const HERO_TRIPTYCH = [
  {
    id: 'bangkalan-fishing-fleet',
    src: '/images/photography/bangkalan-fishing-fleet.webp',
    width: 1800,
    height: 1015,
    title: 'Bangkalan Coastal Fleet',
    caption: 'Traditional fisherfolk boats along the Madura coast, field context for TAWSEC.',
    accentVar: 'var(--color-3)',
    spanClass: 'md:col-span-6',
  },
  {
    id: 'heritage-arched-hall',
    src: '/images/photography/heritage-arched-hall.webp',
    width: 1200,
    height: 1600,
    title: 'Arched Colonnade Light',
    caption: 'Daylight geometry across heritage arched windows.',
    accentVar: 'var(--color-1)',
    spanClass: 'md:col-span-3',
  },
  {
    id: 'twilight-lamps-sky',
    src: '/images/photography/twilight-lamps-sky.webp',
    width: 1600,
    height: 900,
    title: 'East Java Blue Hour',
    caption: 'Evening lamps and cloud cover across the waterfront.',
    accentVar: 'var(--color-2)',
    spanClass: 'md:col-span-3',
  },
];

export const PHOTOGRAPHY_CATEGORIES = [
  { id: 'all', label: 'All frames' },
  { id: 'coast', label: 'Coast & Horizon', swatch: 'var(--color-1)' },
  { id: 'architecture', label: 'Architecture & Campus', swatch: 'var(--color-2)' },
  { id: 'night', label: 'Night Sky', swatch: 'var(--color-3)' },
];

export const PHOTOGRAPHY_ARCHIVE = [
  {
    id: 'unair-campus-tower',
    src: '/images/photography/unair-campus-tower.webp',
    width: 1800,
    height: 1350,
    category: 'architecture',
    title: 'Universitas Airlangga Campus Tower',
    caption: 'Midday clouds framing the university tower in Surabaya.',
  },
  {
    id: 'heritage-arched-hall',
    src: '/images/photography/heritage-arched-hall.webp',
    width: 1200,
    height: 1600,
    category: 'architecture',
    title: 'Arched Colonnade Light Study',
    caption: 'Natural light falling across classic arched windows and timber benches.',
  },
  {
    id: 'bangkalan-fishing-fleet',
    src: '/images/photography/bangkalan-fishing-fleet.webp',
    width: 1800,
    height: 1015,
    category: 'coast',
    title: 'Bangkalan Fishing Fleet',
    caption: 'Anchored traditional wooden boats along the northern Madura shoreline.',
  },
  {
    id: 'mosque-twilight',
    src: '/images/photography/mosque-twilight.webp',
    width: 1200,
    height: 1600,
    category: 'architecture',
    title: 'Minaret at Twilight',
    caption: 'Mosque facade and minaret silhouetted against fading dusk light.',
  },
  {
    id: 'coastal-dawn-branch',
    src: '/images/photography/coastal-dawn-branch.webp',
    width: 1800,
    height: 1013,
    category: 'coast',
    title: 'Coastal Dawn Canopy',
    caption: 'Early morning warmth filtered behind shoreline foliage over calm tides.',
  },
  {
    id: 'waterfront-blue-hour',
    src: '/images/photography/waterfront-blue-hour.webp',
    width: 1600,
    height: 1200,
    category: 'architecture',
    title: 'Waterfront Plaza at Blue Hour',
    caption: 'Concentric stone walkways and warm lamps beside the coastal promenade.',
  },
  {
    id: 'milky-way-zenith',
    src: '/images/photography/milky-way-zenith.webp',
    width: 1000,
    height: 1400,
    category: 'night',
    title: 'Milky Way Core',
    caption: 'Long-exposure night sky study capturing dense star fields.',
  },
  {
    id: 'minimal-coastal-gazebo',
    src: '/images/photography/minimal-coastal-gazebo.webp',
    width: 1600,
    height: 900,
    category: 'coast',
    title: 'Pastel Horizon & Gazebo',
    caption: 'Low tide and soft lavender dusk along a quiet East Java beach.',
  },
  {
    id: 'twilight-lamps-sky',
    src: '/images/photography/twilight-lamps-sky.webp',
    width: 1600,
    height: 900,
    category: 'architecture',
    title: 'Evening Streetlamps',
    caption: 'Warm tungsten arcs set against cobalt dusk clouds.',
  },
  {
    id: 'tidal-flat-sunset',
    src: '/images/photography/tidal-flat-sunset.webp',
    width: 1600,
    height: 899,
    category: 'coast',
    title: 'Tidal Flat Reflections',
    caption: 'Afterglow mirrored across shallow receding water at sunset.',
  },
  {
    id: 'shoreline-golden-sun',
    src: '/images/photography/shoreline-golden-sun.webp',
    width: 787,
    height: 1400,
    category: 'coast',
    title: 'Golden Sun Over Coastal Rocks',
    caption: 'Vertical study of low morning sun reflecting across wet shoreline stones.',
  },
  {
    id: 'sunrise-shoreline-rose',
    src: '/images/photography/sunrise-shoreline-rose.webp',
    width: 1600,
    height: 900,
    category: 'coast',
    title: 'Rose-Gold Sunrise',
    caption: 'High-saturation crimson sky breaking above the eastern horizon.',
  },
  {
    id: 'night-trees-milky-way',
    src: '/images/photography/night-trees-milky-way.webp',
    width: 788,
    height: 1400,
    category: 'night',
    title: 'Starfield Above Canopy',
    caption: 'Night sky and faint galactic band rising over dark silhouettes.',
  },
  {
    id: 'dawn-sea-horizon',
    src: '/images/photography/dawn-sea-horizon.webp',
    width: 1600,
    height: 900,
    category: 'coast',
    title: 'Minimal Dawn Horizon',
    caption: 'Quiet gradient of peach and lilac skies before sunrise.',
  },
  {
    id: 'mirror-beach-dusk',
    src: '/images/photography/mirror-beach-dusk.webp',
    width: 787,
    height: 1400,
    category: 'coast',
    title: 'Wet Sand Dusk Study',
    caption: 'Vertical minimalist reflection along empty evening shoreline.',
  },
];
