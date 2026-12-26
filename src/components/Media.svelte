<script lang="ts">
  import { prefersReducedMotion } from 'svelte/motion';
  import type { Media } from '../data/types';

  let { media }: { media: Media } = $props();
</script>

{#if media.type === 'video'}
  <video
    src={media.src}
    poster={media.poster}
    aria-label={media.label}
    autoplay={!prefersReducedMotion.current}
    preload="metadata"
    controls
    loop
    muted
    playsinline
  ></video>
{:else}
  <picture>
    {#if media.stillSrc}
      <source
        srcset={media.stillSrc}
        media="(prefers-reduced-motion: reduce)"
      />
    {/if}
    <img src={media.src} alt={media.alt} loading="lazy" />
  </picture>
{/if}

<style>
  picture {
    display: contents;
  }

  img,
  video {
    width: 100%;
    aspect-ratio: var(--media-ratio, 3 / 2);
    object-fit: var(--media-fit, cover);
    background: var(--color-accent-pale);
  }
</style>
