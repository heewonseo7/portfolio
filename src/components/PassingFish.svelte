<script lang="ts">
  import { onMount } from 'svelte';

  let passage: HTMLDivElement;
  let entered = $state(false);

  onMount(() => {
    if (!('IntersectionObserver' in window)) {
      entered = true;
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        entered = true;
        observer.disconnect();
      }
    });
    observer.observe(passage);
    return () => observer.disconnect();
  });
</script>

<div class={['passage', { entered }]} bind:this={passage} aria-hidden="true">
  <div class="shoal">
    <img src="/illustrations/sardine.svg" alt="" loading="lazy" />
    <img src="/illustrations/sardine.svg" alt="" loading="lazy" />
    <img src="/illustrations/flying-fish.svg" alt="" loading="lazy" />
  </div>
</div>

<style>
  .passage {
    overflow: hidden;
    height: 4.25rem;
    margin-top: 0.5rem;
    position: relative;
  }

  .shoal {
    position: absolute;
    display: flex;
    align-items: center;
    right: 4%;
    top: 0.75rem;
    gap: 0.4rem;
    opacity: 0.85;
  }

  img {
    width: 2.8rem;
    scale: -1 1;
    rotate: 5deg;
  }

  img:nth-child(2) {
    width: 3.5rem;
    translate: 0 0.65rem;
  }

  img:nth-child(3) {
    width: 4rem;
    rotate: -7deg;
  }

  @media (prefers-reduced-motion: no-preference) {
    .shoal {
      opacity: 0;
    }

    .entered .shoal {
      animation: swim-in 4.5s ease-out both;
    }
  }

  @keyframes swim-in {
    from {
      opacity: 0;
      translate: -30vw 0.8rem;
    }

    25% {
      opacity: 0.85;
    }

    to {
      opacity: 0.85;
      translate: 0 0;
    }
  }
</style>
