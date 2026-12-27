<script lang="ts">
  import { personalInterests } from '../data/personal';
  import PhotoAlbum from './PhotoAlbum.svelte';
</script>

<section aria-labelledby="personal-title">
  <div class="heading">
    <h2 id="personal-title">Outside of research</h2>
    <img src="/illustrations/crab-wave-animated.svg" alt="" loading="lazy" />
  </div>
  <PhotoAlbum items={personalInterests} />
</section>

<style>
  section {
    background: var(--color-background);
    padding-bottom: calc(var(--space-section) / 2 + 1rem);
  }

  .heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-s);
    margin-bottom: var(--space-m);
  }

  h2 {
    color: var(--color-vermilion);
    margin: 0;
  }

  .heading img {
    width: clamp(4rem, 8vw, 6.5rem);
    rotate: -8deg;
  }

  @media (prefers-reduced-motion: reduce) {
    .heading img {
      content: url('/illustrations/crab.svg');
    }
  }
</style>
