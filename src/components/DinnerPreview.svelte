<script lang="ts">
  import type { DinnerMenu, Dish } from '../data/dining';
  import MenuSheet from './MenuSheet.svelte';

  let {
    preview,
    onclose,
  }: { preview: DinnerMenu | Dish | undefined; onclose: () => void } = $props();
  let asText = $state(false);
  let dialog: HTMLDialogElement;
  $effect(() => {
    if (preview && !dialog.open) dialog.showModal();
    else if (!preview && dialog.open) dialog.close();
  });
</script>

<dialog
  bind:this={dialog}
  closedby="any"
  aria-label={preview &&
    ('date' in preview ? 'Menu for ' + preview.date : preview.caption)}
  onclose={() => {
    onclose();
    asText = false;
  }}
>
  {#if preview}
    <header>
      {#if 'date' in preview}
        <button type="button" class="switch" onclick={() => (asText = !asText)}>
          {asText ? 'View printed menu' : 'Read as text'}
        </button>
      {/if}
      <button
        class="close"
        type="button"
        aria-label="Close preview"
        onclick={() => dialog.close()}
      >
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
          <path
            d="M5 5L19 19M19 5L5 19"
            stroke="currentColor"
            stroke-width="1.7"
          />
        </svg>
      </button>
    </header>
    {#if 'date' in preview}
      {#if asText}
        <div class="transcript">
          <h3>{preview.date}</h3>
          {#each preview.courses as course (course.name)}
            <h4>{course.name}</h4>
            {#each course.dishes as dish (dish.title)}
              <p><em>{dish.title}</em>{dish.ingredients}</p>
            {/each}
          {/each}
        </div>
      {:else}
        <MenuSheet menu={preview} />
      {/if}
    {:else}
      <figure>
        <img src={preview.image} alt={preview.alt} width="1248" height="1248" />
        <figcaption><em>{preview.caption}</em>{preview.ingredients}</figcaption>
      </figure>
    {/if}
  {/if}
</dialog>

<style>
  figure img {
    width: 100%;
    height: auto;
  }
  p + p {
    margin-top: 0.8rem;
  }
  button {
    padding: 0;
    border: 0;
    background: none;
    color: inherit;
    font: inherit;
  }
  button:hover {
    color: var(--color-accent);
  }
  dialog {
    width: min(92vw, max(22rem, 62dvh), 42rem);
    max-height: 93dvh;
    padding: 0;
    border: none;
    border-radius: 0.5rem;
    color: var(--color-text);
    background: white;
    overscroll-behavior: contain;
  }
  dialog::backdrop {
    background: #111720ad;
  }
  header {
    display: flex;
    position: sticky;
    top: 0;
    z-index: 1;
    padding: 0.35rem 0.55rem;
    background: white;
    align-items: center;
  }
  header button {
    cursor: pointer;
    height: 44px;
  }
  .switch {
    padding-inline: 0.6rem;
    color: var(--color-accent);
    font-size: 0.94rem;
  }
  .close {
    display: grid;
    place-items: center;
    width: 44px;
    margin-left: auto;
    border-radius: 50%;
  }
  .close:hover {
    background: var(--color-accent-pale);
  }
  dialog:has(figure) {
    width: min(92vw, max(22rem, 72dvh), 45rem);
  }
  figure {
    margin: 0;
  }
  figcaption,
  .transcript {
    text-align: center;
    color: var(--color-text-muted);
    padding: 0 1.3rem 2rem;
    font-size: 0.96rem;
    text-wrap: balance;
  }
  em {
    display: block;
    font: italic 1.5rem/1.2 var(--font-menu);
    color: var(--color-text);
    margin-bottom: 0.35rem;
  }
  .transcript {
    padding-top: 1rem;
  }
  h3 {
    color: var(--color-text);
  }
  h4 {
    font-size: 0.8rem;
    text-transform: uppercase;
    letter-spacing: 0.16em;
    margin: 1.6rem 0 0.6rem;
  }
</style>
