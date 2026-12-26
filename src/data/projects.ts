import type { Link, Media } from './types';

interface ProjectLink extends Link {
  icon: 'github' | 'external';
}

export interface Project {
  title: string;
  description: string;
  media: Media;
  links: ProjectLink[];
}

export const projects: Project[] = [
  {
    title: 'First project',
    description: 'One or two sentences on what it does and why you made it.',
    media: {
      type: 'image',
      src: '/media/projects/gostop.png',
      alt: 'GoStop project cover',
    },
    links: [
      { label: 'View the code', href: 'https://example.com', icon: 'github' },
      { label: 'Try the demo', href: 'https://example.com', icon: 'external' },
    ],
  },
  {
    title: 'Second project',
    description: 'One or two sentences on what it does and why you made it.',
    media: {
      type: 'image',
      src: '/media/projects/hackatbrown.png',
      alt: 'Hack@Brown project cover',
    },
    links: [
      { label: 'View the code', href: 'https://example.com', icon: 'github' },
    ],
  },
  {
    title: 'Third project',
    description: 'One or two sentences on what it does and why you made it.',
    media: {
      type: 'image',
      src: '/media/projects/brownneurotech.png',
      alt: 'GoStop project cover',
    },
    links: [
      { label: 'View the code', href: 'https://example.com', icon: 'github' },
    ],
  },
  {
    title: 'Fourth project',
    description: 'One or two sentences on what it does and why you made it.',
    media: {
      type: 'image',
      src: '/media/projects/gostop.webp',
      alt: 'GoStop project cover',
    },
    links: [
      { label: 'View the code', href: 'https://example.com', icon: 'github' },
    ],
  },
];
