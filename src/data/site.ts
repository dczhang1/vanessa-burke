// Single source of truth for site-wide copy. Edit placeholders in [BRACKETS] before launch.
export const site = {
  name: 'Vanessa Burke',
  url: 'https://vanessaburke.com',
  description:
    'Coaching and consulting for the conversations that matter most. Leadership coaching for early-career professionals, leaders, and academics, and leadership and culture consulting for organizations.',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/vanessa-burke-ph-d-a18a69108/' },
    { label: 'LSU faculty page', href: 'https://www.lsu.edu/hss/psychology/faculty/industrial/vanessa_burke.php' },
  ],
  lab: { label: 'IDEAL Lab', href: 'https://ideal-lab.us/' },
  responseTime: '[X]',
};

export const nav = [
  { label: 'About', href: '/#about' },
  { label: 'Work with me', href: '/services/' },
];

// Lowercase roman numerals for the editorial lists.
export const numerals = ['i.', 'ii.', 'iii.', 'iv.', 'v.'];

export const audiences = [
  { title: 'Early-career professionals', body: 'Finding your footing, building confidence, and making deliberate choices about where your career goes next.' },
  { title: 'Individual leaders', body: 'Managers and directors stepping into bigger roles who want a thinking partner for the people side of leading.' },
  { title: 'Organizations', body: 'Companies, nonprofits, and academic departments that want leaders who handle hard conversations well, and a culture where people speak up.' },
];

export const conversations = [
  'Asking for a raise or promotion',
  'Giving feedback that lands',
  'Setting a boundary with a boss or advisor',
  'Disagreeing with someone senior',
  'Addressing conflict on your team',
  'Starting the conversation you keep avoiding',
  'Building a team where people speak up',
];

// "How I work" is typeset like a script: title is the cue, direction the parenthetical.
export const approach = [
  { title: 'Name the conversation', direction: '(before anything is said)', body: 'We get clear on what needs to be said, to whom, and what you actually want from it.' },
  { title: 'Ground it in evidence', direction: '(in rehearsal)', body: 'Practical frameworks drawn from research, then rehearsal so the words feel like yours.' },
  { title: 'Move forward', direction: '(after you walk out)', body: 'Clear next steps and accountability, so insight turns into change.' },
];

export const offerings = [
  { title: 'Early-career coaching', body: 'For professionals early in their careers who want the confidence to advocate for themselves and speak up.', format: '[FORMAT: e.g. 3 or 6-month engagement, session length and frequency]' },
  { title: 'Leadership coaching', body: 'One-on-one partnership for leaders who need to give hard feedback, resolve conflict, and hold the line well.', format: '[FORMAT: e.g. monthly or biweekly sessions, duration]' },
  { title: 'Academic career & leadership', body: 'For faculty, postdocs, and grad students navigating advisor relationships, co-author tensions, and tough career talks.', format: '[FORMAT: e.g. single sessions or ongoing]' },
] as const;

// Consulting for teams and organizations. Formats are placeholders for Vanessa to fill in.
export const orgOfferings = [
  { title: 'Leadership development', body: 'Coaching and programs for managers and emerging leaders, built around the conversations their roles actually demand.', format: '[FORMAT: e.g. cohort program, length, group size]' },
  { title: 'Workshops & training', body: 'Interactive sessions on giving feedback, navigating conflict, and speaking up, grounded in research and built around practice.', format: '[FORMAT: e.g. half-day or full-day, in person or virtual]' },
  { title: 'Culture & team consulting', body: "Working with leadership teams to understand what's going unsaid, and to build norms where candor and care go together.", format: '[FORMAT: e.g. listening sessions, recommendations, ongoing support]' },
  { title: 'Facilitation', body: 'A steady, neutral guide for the conversations a team needs to have: retreats, reorganizations, and moments of tension.', format: '[FORMAT: e.g. single sessions or offsites]' },
];

export const steps = [
  { title: 'Send an inquiry', body: 'Share a few details about your goals.' },
  { title: 'Intro conversation', body: "A short call to see if we're a good fit." },
  { title: 'Co-create a plan', body: 'We agree on goals, format, and timing.' },
  { title: 'Begin', body: 'Regular sessions with clear next steps.' },
];
