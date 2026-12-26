<script lang="ts">
  import { onMount } from 'svelte';
  import { cubicInOut } from 'svelte/easing';
  import { prefersReducedMotion } from 'svelte/motion';
  import { fly } from 'svelte/transition';

  const animationSource = '/illustrations/sardine-tin.svg';
  // The SVG loops every 3800ms, so the slide must finish before then.
  const animationDuration = 2800;
  const slideDuration = 700;

  // A cached SVG can resume mid-animation on reload; a unique URL restarts it.
  const uncachedSource = `${animationSource}?${Date.now()}`;

  let isVisible = $state(!prefersReducedMotion.current);

  function dismiss() {
    isVisible = false;
  }

  onMount(() => {
    const timer = setTimeout(dismiss, animationDuration);
    return () => clearTimeout(timer);
  });
</script>

<svelte:window onkeydown={dismiss} onpointerdown={dismiss} onwheel={dismiss} />

{#if isVisible}
  <div
    class="intro"
    aria-hidden="true"
    out:fly={{
      y: '-100%',
      opacity: 1,
      duration: slideDuration,
      easing: cubicInOut,
    }}
  >
    <img src={uncachedSource} alt="" onerror={dismiss} />
  </div>
{/if}

<style>
  .intro {
    position: fixed;
    inset: 0;
    z-index: 1;
    display: grid;
    place-items: center;
    background: var(--color-background);
  }

  img {
    width: min(80vw, 20rem);
  }
</style>
