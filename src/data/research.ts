interface Study {
  title: string;
  description: string;
  href?: string;
}

export const research: Study[] = [
  {
    title: 'Tactile feedback for brain-computer interfaces',
    description:
      'I built a neural signal simulator in C and a closed-loop tactile feedback system. I’m testing whether vibration cues help people control both hands.',
  },
  {
    title: 'Universal Brain Models',
    description:
      'Can a decoder trained on EEG recordings work on MEG data? I’m studying how the same model represents these two kinds of brain signals.',
    href: 'https://github.com/heewonseo7/UBM-shared-representational-geometry',
  },
];
