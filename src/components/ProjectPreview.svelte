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

<dialog bind:this={dialog} {onclose} aria-labelledby="preview-title">
  {#if project}
    <button
      type="button"
      class="close"
      onclick={() => dialog.close()}
      aria-label="Close project preview"
    >
      ×
    </button>
    <div class="artwork">
      <Media media={project.media} />
    </div>
    <div class="copy">
      <p class="category">{project.category}</p>
      <h2 id="preview-title">{project.title}</h2>
      <p>{project.description}</p>
      <p>{project.detail}</p>
      {#each project.links as link (link.label)}
        <a href={link.href} target="_blank" rel="noreferrer">
          {link.label}
          <svg aria-hidden="true"><use href="/icons.svg#external" /></svg>
        </a>
      {/each}
    </div>
  {/if}
</dialog>

<style>
  dialog {
    width: min(92vw, 43rem);
    max-height: 90dvh;
    max-width: 100%;
    padding: 0;
    border: 1px solid #b7ad9c;
    background: var(--color-paper);
    color: var(--color-text);
  }

  dialog::backdrop {
    background: #232a2ac2;
  }

  .close {
    position: absolute;
    top: 0.65rem;
    right: 0.65rem;
    z-index: 1;
    background: white;
    color: var(--color-text);
    border: 1px solid var(--color-frame);
    width: 2.5rem;
    aspect-ratio: 1;
    font-size: 1.5rem;
    cursor: pointer;
  }

  .artwork {
    --media-ratio: 16 / 10;
    --media-fit: contain;
    background: white;
  }

  .copy {
    padding: clamp(1.25rem, 4vw, 2rem);
    display: grid;
    gap: 0.65rem;
  }

  .category {
    color: var(--color-olive);
    font-size: var(--text-small);
  }

  h2 {
    margin: 0;
  }

  a {
    justify-self: start;
  }

  a svg {
    width: 0.85em;
    height: 0.85em;
    display: inline-block;
    vertical-align: -0.08em;
  }
</style>
