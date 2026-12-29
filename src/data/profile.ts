import type { Link } from './types';

interface ContactLink extends Link {
  icon: 'email' | 'linkedin' | 'github';
}

interface Experience {
  link: Link;
  logo: string;
  role: string;
  period: string;
  note?: string;
}

interface Profile {
  name: string;
  researchFocus: string;
  cubingStory: string;
  competition: string;
  pool: string;
  experience: Experience[];
  contactLinks: ContactLink[];
}

export const profile: Profile = {
  name: 'Heewon Seo',
  researchFocus: 'I work on sensory feedback for brain-computer interfaces.',
  cubingStory:
    'My mom gave me a puzzle to keep me busy. Somehow I ended up spending nearly half my life speedcubing.',
  competition:
    'for the 2025 World Championships and surprised myself by winning bronze in Megaminx. I compete less these days, but I still love the excuse to travel and catch up with friends.',
  pool: 'Back at Brown, I’m always up for a game of pool.',
  experience: [
    {
      link: { label: 'BrainGate', href: 'https://www.braingate.org/' },
      logo: '/illustrations/braingate.png',
      role: 'Student researcher',
      period: 'Summer 2026 - Present',
    },
    {
      link: { label: 'SimCare', href: 'https://simcare.ai/' },
      logo: '/illustrations/simcare.png',
      role: 'Software engineering intern',
      period: 'Summer 2025',
      note: 'YC S24',
    },
  ],
  contactLinks: [
    { label: 'Email', href: 'mailto:heewon_seo@brown.edu', icon: 'email' },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/heewon-seo7/',
      icon: 'linkedin',
    },
    { label: 'GitHub', href: 'https://github.com/heewonseo7', icon: 'github' },
  ],
};
