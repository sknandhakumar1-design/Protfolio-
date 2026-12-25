/**
 * Site-wide identity, links and navigation for Nandha Kumar S K.
 * Components omit actions whose optional value is `null`, preventing broken links.
 */

export const site = {
  name: 'NANDHA KUMAR S K',
  displayName: 'Nandha Kumar S K',
  shortName: 'Nandha',
  monogram: 'NK',
  role: 'AI / ML Engineer',
  roles: ['Full-Stack Engineering', 'LLM Engineering', 'Agentic AI', 'Machine Learning'],
  url: 'https://github.com/sknandhakumar1-design',
  description:
    'Nandha Kumar S K is an AI / ML Engineer building intelligent applications at the intersection of full-stack engineering, machine learning, LLM engineering, and agentic AI systems.',

  email: 'sknandhakumar1@gmail.com',
  phone: '+91 9363263419',
  phoneHref: 'tel:+919363263419',

  // Drop your resume PDF into /public and set e.g. '/Nandha-Kumar-SK-Resume.pdf' to enable downloads.
  resumeUrl: null as string | null,

  status: {
    label: 'AI / ML Engineer · Full-Stack & Agentic AI',
    location: 'Coimbatore, India',
  },

  socials: [
    { label: 'GitHub', href: 'https://github.com/sknandhakumar1-design' },
    // Replace with your exact LinkedIn profile URL once available.
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  ],
} as const;

export type SectionId = 'about' | 'stack' | 'work' | 'journey' | 'beyond' | 'contact';
export type SceneId = 'top' | SectionId;

/**
 * Page sections in scroll order (02–07; Hero #top is 01).
 * The navigation and numbered section headers both derive from this list.
 */
export const sections: { id: SectionId; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'stack', label: 'Stack' },
  { id: 'work', label: 'Work' },
  { id: 'journey', label: 'Journey' },
  { id: 'beyond', label: 'Beyond' },
  { id: 'contact', label: 'Contact' },
];

/** Exact seven navigation scenes in continuous narrative order (01–07). */
export const scenes: { id: SceneId; label: string; title: string; index: string }[] = [
  { id: 'top', label: 'Arrival', title: 'The Arrival', index: '01' },
  { id: 'about', label: 'About', title: 'The Mind', index: '02' },
  { id: 'stack', label: 'Stack', title: 'The Toolbox', index: '03' },
  { id: 'work', label: 'Work', title: 'The Workshop', index: '04' },
  { id: 'journey', label: 'Journey', title: 'The Journey', index: '05' },
  { id: 'beyond', label: 'Beyond', title: 'Beyond Engineering', index: '06' },
  { id: 'contact', label: 'Contact', title: 'The Convergence', index: '07' },
];

/** Two-digit index for a section, e.g. "02". The hero is 01. */
export const sectionIndex = (id: SectionId) =>
  String(sections.findIndex((s) => s.id === id) + 2).padStart(2, '0');
