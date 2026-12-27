import type { Media } from './types';

export interface PersonalInterest {
  title: string;
  caption: string;
  media: Media;
}

// Sample photographs and copy; swap with personal images and captions.
export const personalInterests: PersonalInterest[] = [
  {
    title: 'Cooking',
    caption:
      'I love cooking for friends, trying new recipes, and finding reasons to get everyone around a table.',
    media: {
      type: 'image',
      src: '/media/personal/cooking-sample.webp',
      alt: 'Sample photograph of a plated meal',
    },
  },
  {
    title: 'Speedcubing',
    caption:
      'An old hobby that has stuck with me, especially the challenge of solving a Megaminx a little faster.',
    media: {
      type: 'image',
      src: '/media/personal/cubing-sample.webp',
      alt: 'Sample photograph of a colorful Megaminx puzzle',
    },
  },
  {
    title: 'Billiards',
    caption: 'One of my favorite ways to spend an evening with friends.',
    media: {
      type: 'image',
      src: '/media/personal/billiards-sample.webp',
      alt: 'Sample photograph of a green billiards table',
    },
  },
  {
    title: 'Reading',
    caption: 'A few books, a cup of coffee, and a quiet afternoon.',
    media: {
      type: 'image',
      src: '/media/personal/reading-sample.webp',
      alt: 'Sample photograph of books and coffee',
    },
  },
];
