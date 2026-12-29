<script lang="ts">
  import { prefersReducedMotion } from 'svelte/motion';
  import tin from '../../public/illustrations/royal-tin.svg?raw';

  let visible = $state(!window.location.hash);

  function dismiss() {
    visible = false;
  }

  function open(overlay: HTMLDivElement) {
    const svg = overlay.querySelector('svg');
    if (!svg?.setCurrentTime || !overlay.animate) {
      dismiss();
      return;
    }

    // The lid winds from 0.47 to 1.93 seconds on the local SVG timeline.
    // Keep a little stillness on both ends, without waiting for an image fetch.
    svg.setCurrentTime(0.1);
    const retreat = svg.animate(
      [
        { transform: 'none', opacity: 1 },
        { transform: 'translateY(-5%) scale(.96)', opacity: 0 },
      ],
      { delay: 2040, duration: 290, easing: 'ease-in', fill: 'forwards' },
    );
    const reveal = overlay.animate([{ opacity: 1 }, { opacity: 0 }], {
      delay: 2150,
      duration: 330,
      easing: 'ease-out',
      fill: 'forwards',
    });
    reveal.onfinish = dismiss;
    const events = new AbortController();
    for (const type of ['wheel', 'keydown', 'pointerdown']) {
      window.addEventListener(type, dismiss, {
        passive: true,
        signal: events.signal,
      });
    }
    return () => {
      events.abort();
      retreat.cancel();
      reveal.cancel();
    };
  }
</script>

{#if visible && !prefersReducedMotion.current}
  <div class="intro" aria-hidden="true" {@attach open}>
    <!-- Trusted illustration from this repository. -->
    {@html tin}
  </div>
{/if}

<style>
  .intro {
    position: fixed;
    inset: 0;
    z-index: 10;
    display: grid;
    place-items: center;
    background: var(--color-background);
  }
  .intro :global(svg) {
    width: min(78vw, 25rem, 90svh);
    height: auto;
  }
</style>
