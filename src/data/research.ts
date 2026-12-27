import type { Media } from './types';

interface ResearchExperience {
  title: string;
  period: string;
  description: string;
  media: Media;
}

interface ResearchGroup {
  organization: string;
  location: string;
  experiences: ResearchExperience[];
}

export const research: ResearchGroup = {
  organization: 'BrainGate',
  location: 'Brown University · Providence, RI',
  experiences: [
    {
      title: 'Sensory feedback for intracortical BCIs',
      period: 'September 2026 – Present',
      description:
        'I built a closed-loop vibrotactile feedback system and am studying how supplementary sensory cues can support bimanual control through brain-computer interfaces.',
      media: {
        type: 'image',
        src: '/media/research/feedback-workflow.svg',
        alt: 'Conceptual closed-loop tactile feedback workflow',
      },
    },
    {
      title: 'Real-time neural signal simulation',
      period: 'Summer 2026',
      description:
        'Built a C-based simulator of multichannel neural recordings and a real-time streaming pipeline for testing brain-computer interface software.',
      media: {
        type: 'image',
        src: '/media/research/signal-workflow.svg',
        alt: 'Illustrative multichannel signal pipeline',
      },
    },
  ],
};
