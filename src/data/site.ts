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
/** Icon shapes for SOCIAL_LINKS, from Simple Icons (CC0). Add one here for every new link. */
export const SOCIAL_ICONS: Record<string, string> = {
  LinkedIn: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  YouTube: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
  Pinterest: 'M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z',
};
export const SAME_AS: string[] = [...new Set<string>([
  'https://www.linkedin.com/company/satin-gloves/',
  'https://www.pinterest.com/satingloves/',
  ...(import.meta.env.PUBLIC_SAME_AS ?? '').split(',').map((s: string) => s.trim()).filter(Boolean),
])];
