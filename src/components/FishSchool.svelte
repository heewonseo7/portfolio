<script lang="ts">
  import { onMount } from 'svelte';
  import { prefersReducedMotion } from 'svelte/motion';

  let { compact = false }: { compact?: boolean } = $props();

  const fish = [
    {
      name: 'Striped bass',
      file: 'striped-bass',
      top: 12,
      width: 15,
      seconds: 34,
      delay: -7,
      flip: true,
    },
    {
      name: 'Red mullet',
      file: 'red-mullet',
      top: 53,
      width: 13,
      seconds: 38,
      delay: -20,
      flip: true,
    },
    {
      name: 'Queen triggerfish',
      file: 'queen-triggerfish',
      top: 18,
      width: 10,
      seconds: 42,
      delay: -32,
      flip: false,
    },
    {
      name: 'Mahi-mahi',
      file: 'mahi-mahi',
      top: 48,
      width: 18,
      seconds: 40,
      delay: -2,
      flip: true,
    },
  ];

  let container: HTMLDivElement;
  let swimming = $state(false);
  let paused = $state(false);

  onMount(() => {
    if (!('IntersectionObserver' in window)) {
      swimming = true;
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      swimming = entry.isIntersecting;
    });
    observer.observe(container);
    return () => observer.disconnect();
  });

  function dartAway(event: MouseEvent & { currentTarget: HTMLButtonElement }) {
    if (prefersReducedMotion.current || paused) return;
    const image = event.currentTarget.querySelector('img');
    if (
      !image ||
      image.getAnimations().some((animation) => animation.id === 'dart')
    )
      return;

    image.animate(
      [
        { translate: '0', opacity: 1 },
        { translate: '65% -20%', opacity: 0, offset: 0.25 },
        { translate: '-30%', opacity: 0, offset: 0.65 },
        { translate: '0', opacity: 1 },
      ],
      { id: 'dart', duration: 1700, easing: 'ease-in-out' },
    );
  }
</script>

<div bind:this={container} class={{ compact, swimming: swimming && !paused }}>
  {#each fish as item, i (item.file)}
    <button
      type="button"
      class="fish"
      onclick={dartAway}
      style:--slot={i}
      style:--fish-top="{item.top}%"
      style:--fish-width="{item.width}%"
      style:--lap="{item.seconds}s"
      style:--delay="{item.delay}s"
      aria-label={item.name}
    >
      <img
        src="/illustrations/{item.file}.svg"
        alt=""
        loading="lazy"
        class={{ flip: item.flip }}
      />
      <span>{item.name}</span>
    </button>
  {/each}
  <button
    type="button"
    class="pause"
    onclick={() => (paused = !paused)}
    aria-label={paused ? 'Resume swimming fish' : 'Pause swimming fish'}
    aria-pressed={paused}
  >
    {paused ? 'Play' : 'Pause'}
  </button>
</div>

<style>
  div {
    position: relative;
    container-type: inline-size;
    height: clamp(8rem, 15vw, 13rem);
    overflow: hidden;
  }

  .compact {
    height: clamp(7.5rem, 12vw, 10rem);
  }

  button {
    font: inherit;
    border: 0;
    cursor: pointer;
    color: var(--color-accent);
  }

  .fish {
    position: absolute;
    top: var(--fish-top);
    left: calc(6% + var(--slot) * 23%);
    background: none;
    padding: 0;
    width: clamp(4.5rem, var(--fish-width), 8.5rem);
  }

  img {
    width: 100%;
  }

  .flip {
    scale: -1 1;
  }

  span {
    font: italic 0.8rem var(--font-menu);
    display: block;
    opacity: 0;
    white-space: nowrap;
  }

  .fish:hover span,
  .fish:focus-visible span {
    opacity: 1;
  }

  .pause {
    position: absolute;
    bottom: 0.5rem;
    right: 0.25rem;
    background: transparent;
    font-size: 0.75rem;
    text-decoration: underline;
    text-underline-offset: 0.2em;
  }

  @media (prefers-reduced-motion: no-preference) {
    .fish {
      left: 0;
      animation: swim var(--lap) linear var(--delay) infinite paused;
    }

    img {
      animation: sway 4s ease-in-out infinite paused;
    }

    .swimming .fish,
    .swimming img {
      animation-play-state: running;
    }

    .fish:hover,
    .fish:focus-visible {
      animation-play-state: paused;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .pause {
      display: none;
    }
  }

  @keyframes swim {
    from {
      translate: -100% 0;
    }

    to {
      translate: 100cqw 0;
    }
  }

  @keyframes sway {
    50% {
      rotate: -2deg;
      transform: translateY(5%);
    }
  }
</style>
