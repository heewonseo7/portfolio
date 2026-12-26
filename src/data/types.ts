export interface Link {
  label: string;
  href: string;
}

export type Media =
  | {
      type: 'image';
      src: string;
      alt: string;
      /** Static frame shown instead of a GIF when reduced motion is on. */
      stillSrc?: string;
    }
  | { type: 'video'; src: string; label: string; poster?: string };
