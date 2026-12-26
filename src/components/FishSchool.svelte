<script lang="ts">
  import { onMount } from 'svelte';
  import { prefersReducedMotion } from 'svelte/motion';

  interface Fish {
    name: string;
    file: string;
    aspectRatio: string;
    facesLeft: boolean;
    left: number;
    top: number;
    width: number;
    angle: number;
    swayDuration: number;
  }

  // Positions and widths are percentages of the school's area.
  const school: Fish[] = [
    {
      name: 'Mahi-mahi',
      file: 'mahi-mahi',
      aspectRatio: '500 / 256',
      facesLeft: true,
      left: 50,
      top: 27,
      width: 44,
      angle: -3,
      swayDuration: 5,
    },
    {
      name: 'Striped bass',
      file: 'striped-bass',
      aspectRatio: '506 / 250',
      facesLeft: true,
      left: 17,
      top: 2,
      width: 31,
      angle: 3,
      swayDuration: 4.2,
    },
    {
      name: 'Parrotfish',
      file: 'parrotfish',
      aspectRatio: '490 / 260',
      facesLeft: true,
      left: 18,
      top: 36,
      width: 25,
      angle: -5,
      swayDuration: 3.6,
    },
    {
      name: 'Red mullet',
      file: 'red-mullet',
      aspectRatio: '484 / 228',
      facesLeft: true,
      left: 38,
      top: 73,
      width: 29,
      angle: 2,
      swayDuration: 4.6,
    },
    {
      name: 'Queen triggerfish',
      file: 'queen-triggerfish',
      aspectRatio: '488 / 364',
      facesLeft: false,
      left: 15,
      top: 68,
      width: 16,
      angle: -3,
      swayDuration: 3.2,
    },
  ];

  let container: HTMLDivElement;
  let isSwimming = $state(false);

  onMount(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        isSwimming = entry.isIntersecting;
      },
      { threshold: 0.2 },
    );
    observer.observe(container);
    return () => observer.disconnect();
  });

  function dartAway(event: MouseEvent & { currentTarget: HTMLButtonElement }) {
    const fish = event.currentTarget;
    const isDarting = fish
      .getAnimations({ subtree: true })
      .some((animation) => animation.id === 'dart');
    if (isDarting || prefersReducedMotion.current) return;

    fish.querySelector('img')?.animate(
      [
        { translate: '0', opacity: 1, easing: 'ease-in' },
        { translate: '70% -30%', opacity: 0, offset: 0.25 },
        { translate: '-30%', opacity: 0, offset: 0.6, easing: 'ease-out' },
        { translate: '0', opacity: 1 },
      ],
      { id: 'dart', duration: 3600 },
    );
  }
</script>

<div bind:this={container} class={{ swimming: isSwimming }}>
  {#each school as fish (fish.file)}
    <button
      type="button"
      onclick={dartAway}
      style:--left={fish.left}
      style:top="{fish.top}%"
      style:width="{fish.width}%"
    >
      <img
        src="/illustrations/{fish.file}.svg"
        alt=""
        loading="lazy"
        class={{ mirrored: fish.facesLeft }}
        style:aspect-ratio={fish.aspectRatio}
        style:--angle="{fish.angle}deg"
        style:--sway="{fish.swayDuration}s"
      />
      <span>{fish.name}</span>
    </button>
  {/each}
</div>

<style>
  div {
    position: relative;
    container-type: inline-size;
    aspect-ratio: 16 / 10;
  }

  button {
    position: absolute;
    left: calc(var(--left) * 1%);
    padding: 0;
    border: 0;
    background: none;
    cursor: pointer;
  }

  img {
    width: 100%;
    rotate: var(--angle);
  }

  .mirrored {
    scale: -1 1;
  }

  span {
    position: absolute;
    top: 100%;
    left: 50%;
    translate: -50%;
    color: var(--color-vermilion);
    font-family: var(--font-display);
    font-size: var(--text-small);
    font-style: italic;
    white-space: nowrap;
    opacity: 0;
    transition: opacity 200ms;
    pointer-events: none;
  }

  button:hover span,
  button:focus-visible span {
    opacity: 1;
  }

  @media (prefers-reduced-motion: no-preference) {
    button {
      --lap: 32s;
      --lap-start: -10cqw;
      --lap-end: calc(
        100cqw + max(var(--page-margin), (100vw - var(--width-page)) / 2)
      );

      /* The negative delay starts each fish near its resting position. */
      animation: swim var(--lap) linear
        calc(var(--lap) * (var(--left) + 10) / -130) infinite;
    }

    img {
      animation: sway var(--sway) ease-in-out infinite;
    }

    button,
    img {
      animation-play-state: paused;
    }

    .swimming button,
    .swimming img {
      animation-play-state: running;
    }
  }

  @keyframes swim {
    from {
      opacity: 0;
      translate: calc(var(--lap-start) - var(--left) * 1cqw);
    }

    12% {
      opacity: 1;
    }

    to {
      translate: calc(var(--lap-end) - var(--left) * 1cqw);
    }
  }

  @keyframes sway {
    50% {
      rotate: calc(var(--angle) - 2deg);
      transform: translateY(5%);
    }
  }
</style>
