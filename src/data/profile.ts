import type { Link } from './types';

interface ContactLink extends Link {
  icon: 'email' | 'linkedin' | 'github';
}

interface Activity {
  description: string;
  link?: Link;
  icon?: string;
}

interface Experience {
  introduction: string;
  link: Link;
  note?: string;
}

interface Profile {
  name: string;
  education: string[];
  interests: string[];
  experience: Experience[];
  contactLinks: ContactLink[];
  brownActivities: Activity[];
}

export const profile: Profile = {
  name: 'Heewon Seo',
  education: [
    'Junior at Brown University',
    'Applied Mathematics & Computer Science',
  ],
  interests: ['Intracortical Brain-Computer Interfaces', 'NeuroAI'],
  experience: [
    {
      introduction: 'Currently at',
      link: { label: 'BrainGate', href: 'https://www.braingate.org/' },
    },
    {
      introduction: 'Previously at',
      link: { label: 'SimCare', href: 'https://simcare.ai/' },
      note: '(YC S24)',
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
  brownActivities: [
    {
      description: 'Organizing',
      link: { label: 'Hack@Brown', href: 'https://hackatbrown.org/' },
    },
    {
      description: 'Leading',
      link: { label: 'Brown Neurotech', href: 'https://brownneurotech.org/' },
    },
    { description: 'And playing pool', icon: '/illustrations/eight-ball.svg' },
  ],
};
