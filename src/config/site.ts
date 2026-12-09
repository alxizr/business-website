// ─────────────────────────────────────────────────────────────────────────────
// SITE CONFIG — the single file that powers every page of this website.
//
// Everything below is SAMPLE CONTENT for a fictional business ("Meridian
// Studio"). Replace it with your real business details and the whole site —
// header, footer, pages, services, testimonials, team, contact — updates
// automatically. For everyday content edits, no other file needs to change.
// ─────────────────────────────────────────────────────────────────────────────

// The site is hosted as a GitHub Pages project page at
// https://alxizr.github.io/business-website/, so every root-relative link must
// carry the Astro `base` prefix. Pass internal hrefs through this helper when
// rendering, e.g. href={withBase('/services')}.
const BASE_PATH = (import.meta.env.BASE_URL ?? '/').replace(/\/$/, '');
export const withBase = (href: string): string =>
  href.startsWith('/') ? `${BASE_PATH}${href}` : href;

export type IconName =
  | 'compass'
  | 'layout'
  | 'growth'
  | 'pen'
  | 'shield'
  | 'users'
  | 'mail'
  | 'phone'
  | 'pin'
  | 'check'
  | 'arrow'
  | 'chevron'
  | 'star'
  | 'code'
  | 'device'
  | 'sparkles'
  | 'bot';

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface Service {
  title: string;
  icon: IconName;
  description: string;
  deliverables: string[];
}

export interface Stat {
  value: string;
  label: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
}

export interface Value {
  icon: IconName;
  title: string;
  description: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  /** Production domain once live, e.g. 'https://www.yourdomain.com'. Used for canonical and social tags. */
  url: string;
  email: string;
  phone: string;
  address: string;
  socials: SocialLink[];
  nav: NavLink[];
  hero: {
    kicker: string;
    title: string;
    /** The part of `title` rendered in the italic accent color. Must match the title text exactly. */
    emphasis: string;
    lede: string;
    primaryCta: NavLink;
    secondaryCta: NavLink;
    clients: string[];
  };
  stats: Stat[];
  services: Service[];
  process: ProcessStep[];
  testimonials: Testimonial[];
  values: Value[];
  team: TeamMember[];
  about: {
    story: string[];
    pullQuote: string;
    facts: { label: string; value: string }[];
  };
  faqs: Faq[];
  /** Structured postal address mirroring `address` — feeds schema.org markup. */
  postalAddress: {
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
  /** Human-readable price range hint — feeds schema.org markup. */
  priceRange: string;
  cta: {
    title: string;
    text: string;
    buttonLabel: string;
    buttonHref: string;
  };
  footerBlurb: string;
}

export const site: SiteConfig = {
  // ── Core identity ─────────────────────────────────────────────────────────
  name: 'Meridian Studio',
  tagline: 'Strategy, design & technology for growing businesses',
  description:
    'Meridian Studio is an engineering-led studio: production software, Android and iOS apps, AI and agent systems — plus the strategy, design, and web work that takes them to market.',
  url: 'https://alxizr.github.io',

  // ── Contact details ───────────────────────────────────────────────────────
  email: 'hello@meridianstudio.com',
  phone: '+1 (555) 012-3456',
  address: '123 Harbor Lane, Suite 400 · Portland, OR 97204',
  postalAddress: {
    streetAddress: '123 Harbor Lane, Suite 400',
    addressLocality: 'Portland',
    addressRegion: 'OR',
    postalCode: '97204',
    addressCountry: 'US',
  },
  priceRange: '$50,000–$100,000+ per project',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/your-handle' },
    { label: 'Instagram', href: 'https://www.instagram.com/your-handle' },
    { label: 'X / Twitter', href: 'https://x.com/your-handle' },
  ],

  // ── Main navigation ──────────────────────────────────────────────────────
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],

  // ── Home page hero ────────────────────────────────────────────────────────
  hero: {
    kicker: 'Meridian Studio · Strategy — Design — Technology',
    title: 'We help ambitious businesses grow with clarity and craft.',
    emphasis: 'clarity and craft',
    lede:
      'We are a small team of engineers, designers, and strategists who ship production software, mobile apps, and AI systems — and the brands and websites that carry them.',
    primaryCta: { label: 'Start a project', href: '/contact' },
    secondaryCta: { label: 'Explore our services', href: '/services' },
    clients: ['Bloomfield & Co.', 'Northgate Logistics', 'Aster Labs', 'Fernwood Coffee'],
  },

  // ── Stats band (home) ─────────────────────────────────────────────────────
  stats: [
    { value: '20+', label: 'years of experience' },
    { value: '140+', label: 'projects delivered' },
    { value: '96%', label: 'clients who return or refer' },
    { value: '5', label: 'clients at a time, tops' },
  ],

  // ── Services ──────────────────────────────────────────────────────────────
  services: [
    {
      title: 'Software Engineering',
      icon: 'code',
      description:
        'Applications, APIs, and integrations designed, built, and kept running in production — by engineers who ship to real users, not to slide decks.',
      deliverables: [
        'Application & platform development',
        'API design & third-party integrations',
        'Cloud infrastructure & CI/CD',
        'Code audits & legacy modernization',
      ],
    },
    {
      title: 'Mobile Engineering',
      icon: 'device',
      description:
        'Native Android and iOS apps shipped to both stores — performance, offline-first data, and release engineering that lands updates without drama.',
      deliverables: [
        'Native Android (Kotlin)',
        'Native iOS (Swift)',
        'App Store & Play Store launch',
        'Crash monitoring & release engineering',
      ],
    },
    {
      title: 'AI Engineering',
      icon: 'sparkles',
      description:
        'LLM-powered features that survive contact with production — retrieval, evaluation, and cost budgets included, because a demo is not a product.',
      deliverables: [
        'LLM feature design & integration',
        'Retrieval & RAG pipelines',
        'Evaluation, monitoring & guardrails',
        'Latency & cost optimization',
      ],
    },
    {
      title: 'Agent Engineering',
      icon: 'bot',
      description:
        'Agents that do real work — tool use, feedback loops, and humans in control — deployed against workflows that measurably pay for themselves.',
      deliverables: [
        'Agent workflow design',
        'Tool & API integration',
        'Agent evaluation & safety rails',
        'Human-in-the-loop review',
      ],
    },
    {
      title: 'Brand Strategy',
      icon: 'compass',
      description:
        'We define what makes you different and turn it into a story your customers understand — and remember.',
      deliverables: [
        'Brand audit & research',
        'Positioning and messaging',
        'Naming and verbal identity',
        'Visual identity direction',
      ],
    },
    {
      title: 'Web Design & Development',
      icon: 'layout',
      description:
        'Fast, accessible websites built on modern technology — designed to convert and easy for your team to maintain.',
      deliverables: [
        'UX/UI design',
        'Astro or React development',
        'CMS integration',
        'Performance optimization',
      ],
    },
    {
      title: 'Digital Marketing',
      icon: 'growth',
      description:
        'Campaigns grounded in strategy — from SEO to email — that move the numbers you actually care about.',
      deliverables: [
        'SEO & content strategy',
        'Email campaigns',
        'Analytics & reporting',
        'Paid campaign management',
      ],
    },
    {
      title: 'Content & Copywriting',
      icon: 'pen',
      description:
        'Words that sound like you and sell what you do — across your site, campaigns, and collateral.',
      deliverables: [
        'Website copywriting',
        'Brand voice guidelines',
        'Case studies',
        'Editorial calendars',
      ],
    },
  ],

  // ── Process (home) ────────────────────────────────────────────────────────
  process: [
    {
      step: '01',
      title: 'Discover',
      description:
        'We learn your business, market, and goals — and agree on what success looks like before anything is designed.',
    },
    {
      step: '02',
      title: 'Design',
      description:
        'We explore directions, share our thinking openly, and refine one concept into something you are proud of.',
    },
    {
      step: '03',
      title: 'Build',
      description:
        'We implement with care — clean code, real content, and rigorous testing on every device that matters.',
    },
    {
      step: '04',
      title: 'Grow',
      description:
        'We launch, measure what matters, and keep improving — so the site keeps earning its keep.',
    },
  ],

  // ── Testimonials (home) ───────────────────────────────────────────────────
  testimonials: [
    {
      quote:
        'Meridian rebuilt our website in eight weeks and qualified inquiries doubled. They think like partners, not vendors.',
      name: 'Sarah Chen',
      role: 'Founder, Bloomfield & Co.',
    },
    {
      quote:
        'The strategy work alone was worth the engagement. For the first time, our whole team tells the same story in every pitch.',
      name: 'Daniel Okafor',
      role: 'CEO, Northgate Logistics',
    },
  ],

  // ── Values (about) ────────────────────────────────────────────────────────
  values: [
    {
      icon: 'compass',
      title: 'Clarity first',
      description:
        'If it does not make sense to your customers, nothing else matters. Every project starts with the message.',
    },
    {
      icon: 'shield',
      title: 'Honest timelines',
      description:
        'We commit to dates we can keep, and we tell you early when something changes — because surprises are for birthdays.',
    },
    {
      icon: 'star',
      title: 'Craft in the details',
      description:
        'Kerning, page speed, the exact shade of teal — the small things are not the small things. They are the work.',
    },
    {
      icon: 'users',
      title: 'Long-term partnership',
      description:
        'Most of our work comes from clients we have already worked with. That is not luck — that is the plan.',
    },
  ],

  // ── Team (about) ──────────────────────────────────────────────────────────
  team: [
    {
      name: 'Alex Morgan',
      role: 'Founder & Strategy Director',
      bio: 'Twenty-plus years helping brands find their footing — from two-person startups to the Fortune 500.',
    },
    {
      name: 'Priya Raman',
      role: 'Design Lead',
      bio: 'Believes good design is mostly good listening. Previously at two award-winning studios.',
    },
    {
      name: 'Tom Bergström',
      role: 'Lead Developer',
      bio: 'Builds fast, accessible websites — and the systems that keep them that way.',
    },
  ],

  // ── About page content ─────────────────────────────────────────────────────
  about: {
    story: [
      'Meridian Studio started in 2014 with a simple observation: most businesses do not need more marketing — they need clearer thinking about what they are and who they serve.',
      'Today we are a team of strategists, designers, and developers who believe great work comes from long partnerships. From the beginning, most of our projects have arrived through referrals and returning clients.',
      'We stay deliberately small, work with a handful of clients at a time, and measure our success by yours: more inquiries, clearer positioning, and a website your whole team is proud to send people to.',
    ],
    pullQuote: 'Good strategy tells you what not to do. Good design makes the rest inevitable.',
    facts: [
      { label: 'Founded', value: '2014' },
      { label: 'Headquarters', value: 'Portland, OR' },
      { label: 'Team size', value: '9 people' },
      { label: 'Clients served', value: '140+' },
    ],
  },

  // ── FAQ (services) ─────────────────────────────────────────────────────────
  // Each answer leads with the direct answer in the first sentence — answer
  // engines (Google AI Overviews, ChatGPT, Perplexity, Claude) lift FAQ
  // content verbatim, so front-load the facts and keep context second.
  faqs: [
    {
      question: 'How much does a project cost?',
      answer:
        'Most proposals start between $50,000 and $100,000, depending on scope, timeline, and other factors. After a short discovery call we send a fixed proposal with one clear price — no hourly meters running and no surprises.',
    },
    {
      question: 'How long does a website take?',
      answer:
        'A focused marketing site typically takes 6–10 weeks from kickoff to launch, including strategy, design, build, and content. Larger brand engagements can run 12–16 weeks.',
    },
    {
      question: 'How long do apps and AI systems take?',
      answer:
        'A first mobile release typically takes 3–5 months to reach the stores. AI features and agents are faster — most land in 6–10 weeks, with the second half spent on evaluation, guardrails, and cost control rather than the demo. Agents that touch real workflows start with a paid pilot, then scale.',
    },
    {
      question: 'What does your process look like?',
      answer:
        'Four phases: Discover, Design, Build, and Grow. You see progress every week, and the same senior team carries your project from strategy to launch — nothing gets lost in a handoff.',
    },
    {
      question: 'Do you work with small businesses?',
      answer:
        'Yes — about half of our clients are teams of ten or fewer. We scope the work to fit real budgets and keep the process simple.',
    },
    {
      question: 'What do you need from us to start?',
      answer:
        'One decision-maker, honest feedback, and whatever brand assets you already have. We take it from there — no homework packet required.',
    },
    {
      question: 'Do you offer support after launch?',
      answer:
        'Yes. Every project includes a post-launch check-in, and most clients keep a simple monthly retainer for updates, content changes, and performance reviews.',
    },
    {
      question: 'Who owns the work when the project ends?',
      answer:
        'You do. On final payment, all designs, code, content, and accounts are yours — transferred in full and documented, so you are never locked in.',
    },
  ],

  // ── Reusable call-to-action band ───────────────────────────────────────────
  cta: {
    title: 'Have a project in mind?',
    text: 'Tell us where you are headed — we will help you get there with clarity and craft.',
    buttonLabel: 'Start the conversation',
    buttonHref: '/contact',
  },

  footerBlurb:
    'A full-service studio for ambitious businesses. Strategy, design, and technology under one roof.',
};
