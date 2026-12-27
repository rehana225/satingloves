import images from './images.json';

export { images };

export const SITE_URL = 'https://satingloves.org';
export const NAME = 'Satin Gloves';
export const SIGNATURE =
  'Cultivating young minds, unlocking their potential, and multiplying the possibilities of their futures.';
export const WARM_LINE = 'Cultivating young minds. Multiplying what is possible.';
export const PAIN_LINE = 'Help your students use AI to open doors, not take shortcuts.';
export const KEY_LINE = 'You can outsource the work. Do not outsource your understanding.';
export const DEFINITION =
  'Satin Gloves partners with schools and workforce organizations to develop youth economic capability through entrepreneurship education, financial literacy, workforce readiness, and supervised use of AI.';
export const CTA = 'Start a Partnership Conversation';
export const AUDIENCE_EYEBROW = 'For schools and workforce partners';
/** Replace only with bio text Rehana has approved. */
export const FOUNDER_BIO =
  'Rehana Mohamed is an educator and speaker who helps young people build economic capability through execution.';
export const FOUNDER_ALT = 'Rehana Mohamed, founder of Satin Gloves';

export const TRANSFORMATION = ['Potential', 'Proof', 'Capability', 'Agency'];
export const LOOP = ['Learn', 'Practice', 'Apply', 'Feedback', 'Try Again'];

export type Pathway = {
  id: 'ai-workforce-readiness' | 'entrepreneurship-financial-literacy';
  label: string;
  title: string;
  line: string;
  body: string;
  chips: string[];
  href: string;
  partnerHref: string;
  tone: 'teal' | 'purple';
};

export const PATHWAY_1: Pathway = {
  id: 'ai-workforce-readiness',
  label: 'Pathway 1',
  title: 'AI and Workforce Readiness',
  line: PAIN_LINE,
  body: 'Teach students to understand and maximize AI with guardrails, so the tool builds judgment and workforce capability instead of becoming something they get punished for using.',
  chips: ['Supervised AI', 'Judgment', 'Real-world proof'],
  href: '/pathways/ai-workforce-readiness',
  partnerHref: '/partner?pathway=ai-workforce-readiness',
  tone: 'teal',
};

export const PATHWAY_2: Pathway = {
  id: 'entrepreneurship-financial-literacy',
  label: 'Pathway 2',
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

export type Faq = { q: string; a: string };

/** Off until set in Netlify. See .env.example. */
export const BOOKING_URL = (import.meta.env.PUBLIC_BOOKING_URL ?? '').trim();
export const SAME_AS = (import.meta.env.PUBLIC_SAME_AS ?? '').split(',').map((s: string) => s.trim()).filter(Boolean);
