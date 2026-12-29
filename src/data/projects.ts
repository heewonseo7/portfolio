import type { Link, Media } from './types';

export interface Project {
  title: string;
  backdrop: 'aurora' | 'snow';
  category: string;
  description: string;
  detail: string;
  media: Media;
  link?: Link;
}

export const projects: Project[] = [
  {
    title: 'Brown Neurotech',
    backdrop: 'aurora',
    category: 'Neurotechnology',
    description: 'Workshops, projects, and research at Brown.',
    detail:
      'I lead Brown Neurotech. Our site brings together workshops, student projects, and a reading group for people looking for a way into neurotechnology.',
    media: {
      type: 'image',
      src: '/media/projects/brown-neurotech.jpg',
      alt: 'Brown Neurotech homepage with a brain made of glowing blue, pink, and violet dots on black',
    },
    link: {
      label: 'Visit Brown Neurotech',
      href: 'https://brownneurotech.org/',
    },
  },
  {
    title: 'Brain Storm 2027',
    backdrop: 'snow',
    category: 'Web design',
    description: 'A hackathon site concept for Precision Neuroscience.',
    detail:
      'I built the site around a snow-covered brain for the February hackathon in Boston. Visitors can turn the snowfall on and off, compare the two challenge tracks, and add the weekend schedule to their calendars.',
    media: {
      type: 'image',
      src: '/media/projects/brain-storm-2027.jpg',
      alt: 'Precision Neuroscience’s Brain Storm landing page with a giant snow brain and two snowmen',
    },
    link: {
      label: 'Explore the concept',
      href: 'https://heewonseo7.github.io/brain-storm-2027/',
    },
  },
];
