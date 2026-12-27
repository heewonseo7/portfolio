<script lang="ts">
  import { prefersReducedMotion } from 'svelte/motion';
  import type { Media } from '../data/types';

  let { media, thumbnail = false }: { media: Media; thumbnail?: boolean } =
    $props();
</script>

{#if media.type === 'video'}
  <video
    src={media.src}
    poster={media.poster}
    aria-label={media.label}
    autoplay={!thumbnail && !prefersReducedMotion.current}
    preload="metadata"
    controls={!thumbnail}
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
