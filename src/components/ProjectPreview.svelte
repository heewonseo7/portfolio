<script lang="ts">
  import type { Project } from '../data/projects';
  import Media from './Media.svelte';

  let {
    project,
    onclose,
  }: { project: Project | undefined; onclose: () => void } = $props();
  let dialog: HTMLDialogElement;

  $effect(() => {
    if (project && !dialog.open) dialog.showModal();
    else if (!project && dialog.open) dialog.close();
  });
</script>

<dialog
  bind:this={dialog}
  {onclose}
  aria-labelledby="preview-title"
  closedby="any"
>
  {#if project}
    <header>
      <h2 id="preview-title">{project.title}</h2>
      <button
        type="button"
        onclick={() => dialog.close()}
        aria-label="Close project preview"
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
    <div class="artwork">
      <Media media={project.media} />
    </div>
    <div class="copy">
      <p class="category">{project.category}</p>
      <p>{project.detail}</p>
      {#if project.link}
        <a href={project.link.href} target="_blank" rel="noreferrer">
          {project.link.label}
        </a>
      {/if}
    </div>
  {/if}
</dialog>

<style>
  :global(html:has(dialog[open])) {
    overflow: hidden;
  }
  dialog {
    width: min(92vw, 55rem);
    max-height: 91dvh;
    padding: 0;
    border: 0;
    border-radius: 0.75rem;
    color: var(--color-text);
    background: white;
    overscroll-behavior: contain;
  }
  dialog::backdrop {
    background: #111720b8;
  }
  header {
    position: sticky;
    top: 0;
    background: white;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.62rem 1rem 0.62rem clamp(1.2rem, 4vw, 2rem);
  }
  h2 {
    font-size: clamp(1.2rem, 3vw, 1.6rem);
    margin: 0;
  }
  button {
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: white;
    color: var(--color-text);
    border: none;
    width: 44px;
    flex: none;
    height: 44px;
    cursor: pointer;
  }
  button:hover {
    background: var(--color-accent-pale);
  }
  .artwork {
    --media-ratio: auto;
    --media-fit: contain;
  }
  .artwork :global(img) {
    background: white;
    max-height: 57dvh;
  }
  .copy {
    padding: clamp(1.2rem, 4vw, 2rem);
    display: grid;
    gap: 0.55rem;
  }
  p {
    max-width: 70ch;
  }
  .category {
    color: var(--color-text-muted);
    font-size: 0.9rem;
  }
  a {
    justify-self: start;
    font-weight: 550;
  }
</style>
