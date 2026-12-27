import type { Link, Media } from './types';

interface ProjectLink extends Link {
  icon: 'github' | 'external';
}

export interface Project {
  title: string;
  category: string;
  description: string;
  detail: string;
  media: Media;
  links: ProjectLink[];
}

// Draft portfolio copy; replace these descriptions and links with final content.
export const projects: Project[] = [
  {
    title: 'Go-Stop',
    category: 'Software · Games',
    description:
      'Bringing a traditional Korean card game online, so friends can play together from anywhere.',
    detail:
      'An exploration of multiplayer game design, game-state synchronization, and the visual language of traditional hwatu cards.',
    media: {
      type: 'image',
      src: '/media/projects/gostop-cover.webp',
      alt: 'Go-Stop title surrounded by colorful hwatu cards on a deep green background',
    },
    links: [],
  },
  {
    title: 'Universal Brain Models',
    category: 'Machine learning · Neuroscience',
    description:
      'Exploring whether EEG and MEG share representations in a neural foundation model.',
    detail:
      'A research project comparing modality-specific decoding and representational geometry. The thumbnail is an existing project illustration; the final write-up can be added here.',
    media: {
      type: 'image',
      src: '/media/projects/ubm-cover.webp',
      alt: 'Universal Brain Model research illustration featuring EEG and MEG',
    },
    links: [],
  },
  {
    title: 'Hack@Brown',
    category: 'Community · Design',
    description:
      'Creating a welcoming space for students to build, experiment, and meet one another.',
    detail:
      'A place to share the people, design work, and experiences behind Brown’s student-run hackathon.',
    media: {
      type: 'image',
      src: '/media/projects/hackatbrown-cover.webp',
      alt: 'Hack@Brown event cover',
    },
    links: [
      {
        label: 'Visit Hack@Brown',
        href: 'https://hackatbrown.org/',
        icon: 'external',
      },
    ],
  },
  {
    title: 'Brown Neurotech',
    category: 'Community · Neurotechnology',
    description:
      'Building a student community around brain-computer interfaces and neurotechnology.',
    detail:
      'A space for hands-on projects, workshops, paper discussions, and collaboration across disciplines.',
    media: {
      type: 'image',
      src: '/media/projects/brownneurotech-cover.webp',
      alt: 'Brown Neurotech identity on a dark blue background',
    },
    links: [
      {
        label: 'Visit Brown Neurotech',
        href: 'https://brownneurotech.org/',
        icon: 'external',
      },
    ],
  },
];
