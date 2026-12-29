<script lang="ts">
  import type { PersonalInterest } from '../data/personal';
  import Media from './Media.svelte';

  let { items }: { items: PersonalInterest[] } = $props();
  let current = $state(0);
  const selected = $derived(items[current]);

  function advance(direction: number) {
    current = (current + direction + items.length) % items.length;
  }
</script>

{#if selected}
  <div class="album">
    <figure class="photograph">
      {#key selected.title}
        <div class="photo"><Media media={selected.media} /></div>
      {/key}
      <figcaption>Sample photograph · {selected.title}</figcaption>
    </figure>
    <div class="notes">
      <div class="note" aria-live="polite">
        <h3>{selected.title}</h3>
        <p>{selected.caption}</p>
      </div>
      <div class="filmstrip" role="group" aria-label="Choose a hobby">
        {#each items as item, i (item.title)}
          <button
            type="button"
            class={{ active: current === i }}
            aria-pressed={current === i}
            onclick={() => (current = i)}
          >
            <Media media={item.media} thumbnail />
            <span>{item.title}</span>
          </button>
        {/each}
      </div>
      <div class="controls">
        <button
          type="button"
          onclick={() => advance(-1)}
          aria-label="Previous photograph"
        >
          Previous
        </button>
        <span>{current + 1} / {items.length}</span>
        <button
          type="button"
          onclick={() => advance(1)}
          aria-label="Next photograph"
        >
          Next
        </button>
      </div>
    </div>
  </div>
{/if}

<style>
  .album {
    display: grid;
    align-items: center;
    gap: clamp(2rem, 5vw, 4rem);
    background: var(--color-background);
    padding: 1rem 0.5rem;
  }

  .photograph {
    --media-ratio: 4 / 3;
    margin: 0;
    background: var(--color-background);
    padding: 0.65rem 0.65rem 0;
    rotate: -1.4deg;
    box-shadow: 0 2px 9px #38483a20;
  }

  .photo {
    overflow: hidden;
  }

  figcaption {
    padding: 0.7rem 0.25rem 0.85rem;
    color: var(--color-text-muted);
    font: italic 0.9rem var(--font-menu);
  }

  .notes {
    display: grid;
    gap: 1.5rem;
  }

  .note {
    min-height: 7.5rem;
  }

  h3 {
    font-size: clamp(1.75rem, 3vw, 2.4rem);
    color: var(--color-olive);
    margin-bottom: 0.65rem;
  }

  .filmstrip {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 0.5rem;
  }

  .filmstrip button {
    --media-ratio: 1;
    min-width: 0;
    padding: 0.2rem;
    border: 1px solid transparent;
    background: var(--color-background);
    color: var(--color-text);
    font: inherit;
    cursor: pointer;
    transition: border-color 160ms;
  }

  .filmstrip button.active,
  .filmstrip button:hover {
    border-color: var(--color-olive);
  }

  .filmstrip span {
    display: block;
    font-size: clamp(0.62rem, 1.3vw, 0.78rem);
    padding-top: 0.25rem;
    overflow-wrap: anywhere;
  }

  .controls {
    display: flex;
    align-items: center;
    gap: 0.85rem;
    font-size: var(--text-small);
    color: var(--color-olive);
  }

  .controls button {
    padding-inline: 0.72rem;
    height: 2.4rem;
    border: 1px solid var(--color-olive);
    background: transparent;
    color: var(--color-olive);
    font: inherit;
    cursor: pointer;
  }

  .controls button:hover {
    background: var(--color-olive);
    color: white;
  }

  @media (min-width: 54rem) {
    .album {
      grid-template-columns: minmax(0, 1.12fr) minmax(0, 1fr);
      gap: clamp(2rem, 5vw, 4rem);
    }

    .photograph {
      --media-ratio: 1.2;
    }
  }
</style>
