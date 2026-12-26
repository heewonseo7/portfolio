import type { Media } from './types';

export interface PersonalInterest {
  title: string;
  caption: string;
  media: Media;
}

export const personalInterests: PersonalInterest[] = [
  {
    title: 'Speedcubing',
    caption: 'A sentence about speedcubing.',
    media: {
      type: 'image',
      src: '/media/personal/speedcubing-placeholder.svg',
      alt: 'Placeholder for a speedcubing photo',
    },
  },
  {
    title: 'Cooking',
    caption: 'A sentence about cooking.',
    media: {
      type: 'image',
      src: '/media/personal/cooking-placeholder.svg',
      alt: 'Placeholder for a cooking photo',
    },
  },
  {
    title: 'Another interest',
    caption: 'A sentence about something else you enjoy.',
    media: {
      type: 'image',
      src: '/media/personal/interest-placeholder.svg',
      alt: 'Placeholder for a personal photo',
    },
  },
  {
    title: 'One more interest',
    caption: 'A sentence about something else you enjoy.',
    media: {
      type: 'image',
      src: '/media/personal/interest-placeholder.svg',
      alt: 'Placeholder for a personal photo',
    },
  },
];
