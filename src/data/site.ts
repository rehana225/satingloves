import images from './images.json';

export { images };

export const SITE_URL = 'https://satingloves.org';
export const NAME = 'Satin Gloves';
export const SIGNATURE =
  'Cultivating young minds, unlocking their potential, and multiplying the possibilities of their futures.';
export const WARM_LINE = 'Cultivating young minds. Multiplying what is possible.';
export const PAIN_LINE = 'Help your students use AI to open doors, not take shortcuts.';
export const DEFINITION =
  'Satin Gloves is an Arizona education business that brings entrepreneurship education, financial literacy, workforce readiness, and AI literacy to high school students ages 14 to 18. It works with schools, districts, career and technical education (CTE) programs, and youth workforce organizations. Rehana Mohamed founded it.';
export const CTA = 'Start a Partnership Conversation';
export const AUDIENCE_EYEBROW = 'For high schools, CTE programs, and youth workforce partners';
/** Replace only with bio text Rehana has approved. */
export const FOUNDER_BIO =
  'Rehana Mohamed is an educator, former CFO and founder of Satin Gloves, helping young people build financial capability, entrepreneurial skills and workforce readiness.';
export const FOUNDER_ALT = 'Rehana Mohamed, founder of Satin Gloves';

export const TRANSFORMATION = ['Potential', 'Proof', 'Capability', 'Agency'];
export const LOOP = ['Idea', 'Validation', 'Pricing', 'Offer', 'First Sale', 'Reflection'];
export const PRACTICE = ['Learn', 'Practice', 'Apply', 'Feedback', 'Try Again'];

export type Pathway = {
  id: 'ai-workforce-readiness' | 'entrepreneurship-financial-literacy';
  title: string;
  line: string;
  body: string;
  chips: string[];
  href: string;
  partnerHref: string;
  tone: 'gold' | 'purple';
};

export const PATHWAY_1: Pathway = {
  id: 'ai-workforce-readiness',
  title: 'AI and Workforce Readiness',
  line: PAIN_LINE,
  body: 'Build AI literacy with guardrails. Students learn to understand and maximize AI, so the tool builds judgment and workforce capability instead of becoming something they get punished for using.',
  chips: ['Supervised AI', 'Judgment', 'Real-world proof'],
  href: '/pathways/ai-workforce-readiness',
  partnerHref: '/partner?pathway=ai-workforce-readiness',
  tone: 'gold',
};

export const PATHWAY_2: Pathway = {
  id: 'entrepreneurship-financial-literacy',
  title: 'Entrepreneurship and Financial Literacy',
  line: WARM_LINE,
  body: 'Give students real practice creating value and understanding money, from shaping an idea and pricing an offer to reading a paycheck and making adult financial decisions.',
  chips: ['Create value', 'Understand money', 'Paycheck readiness'],
  href: '/pathways/entrepreneurship-financial-literacy',
  partnerHref: '/partner?pathway=entrepreneurship-financial-literacy',
  tone: 'purple',
};

export const PLAN = [
  { title: 'See the gap', body: 'Identify where students take shortcuts, where AI is underused, and where financial and entrepreneurial capability needs practice.' },
  { title: 'Practice with guardrails', body: 'Students use AI to brainstorm, research, draft, organize, and compare options while they make decisions and validate with real people.' },
  { title: 'Prove and present', body: 'Students bring back evidence of what they built, tested, learned, and would do next.' },
];

export type Faq = { q: string; a: string; link?: string[] };

/** Off until set in Netlify. See .env.example. */
export const BOOKING_URL = (import.meta.env.PUBLIC_BOOKING_URL ?? '').trim();
/** Footer "Let's connect" links, shown on every page. */
export const SOCIAL_LINKS: [string, string][] = [
  ['LinkedIn', 'https://www.linkedin.com/company/satin-gloves/'],
  ['YouTube', 'https://www.youtube.com/@RehanaSpeaks'],
  ['Pinterest', 'https://www.pinterest.com/satingloves/'],
];
export const SAME_AS: string[] = [...new Set<string>([
  'https://www.linkedin.com/company/satin-gloves/',
  'https://www.pinterest.com/satingloves/',
  ...(import.meta.env.PUBLIC_SAME_AS ?? '').split(',').map((s: string) => s.trim()).filter(Boolean),
])];
