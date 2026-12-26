<script lang="ts">
  import type { PersonalInterest } from '../data/personal';
  import Media from './Media.svelte';

  let { items }: { items: PersonalInterest[] } = $props();

  let track: HTMLUListElement;

  function scrollByItem(direction: 1 | -1) {
    const itemWidth = track.firstElementChild?.clientWidth ?? 0;
    track.scrollBy({ left: direction * itemWidth });
  }
</script>

<ul bind:this={track}>
  {#each items as item (item.title)}
    <li>
      <Media media={item.media} />
      <h3>{item.title}</h3>
      <p>{item.caption}</p>
    </li>
  {/each}
</ul>

<div class="controls">
  <button type="button" onclick={() => scrollByItem(-1)}>Previous</button>
  <button type="button" onclick={() => scrollByItem(1)}>Next</button>
</div>

<style>
  ul {
    display: flex;
    gap: var(--space-m);
    overflow-x: auto;
    scroll-snap-type: x mandatory;
  }

  li {
    flex: 0 0 min(85%, 28rem);
    scroll-snap-align: start;
  }

  h3 {
    margin-block: var(--space-s) var(--space-xs);
  }

  .controls {
    display: flex;
    gap: var(--space-m);
    margin-top: var(--space-m);
  }

  button {
    padding: var(--space-xs) 0;
    border: 0;
    background: none;
    color: var(--color-accent);
    font: inherit;
    text-decoration: underline;
    text-underline-offset: 0.2em;
    cursor: pointer;
  }

  button:hover {
    color: var(--color-vermilion);
  }

  @media (prefers-reduced-motion: no-preference) {
    ul {
      scroll-behavior: smooth;
    }
  }
</style>
