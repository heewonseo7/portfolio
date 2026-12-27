<script lang="ts">
  import type { Project } from '../data/projects';
  import Media from './Media.svelte';

  let {
    project,
    featured = false,
    onpreview,
  }: {
    project: Project;
    featured?: boolean;
    onpreview: () => void;
  } = $props();
</script>

<article class={{ featured }}>
  <button
    type="button"
    class="frame"
    onclick={onpreview}
    aria-label="Preview {project.title}"
  >
    <Media media={project.media} thumbnail />
    <span class="preview-icon" aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.7"
      >
        <path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5" />
      </svg>
    </span>
  </button>
  <div class="caption">
    <p class="category">{project.category}</p>
    <h3>{project.title}</h3>
    <p>{project.description}</p>
    {#if project.links.length}
      <ul>
        {#each project.links as link (link.label)}
          <li>
            <a href={link.href} target="_blank" rel="noreferrer">
              {link.label}
              <svg aria-hidden="true"><use href="/icons.svg#external" /></svg>
            </a>
          </li>
        {/each}
      </ul>
    {/if}
  </div>
</article>

<style>
  article {
    min-width: 0;
  }

  .frame {
    --media-ratio: 16 / 10;
    position: relative;
    display: block;
    width: 100%;
    padding: 0.35rem;
    border: 1px solid #cfc5b2;
    background: #fff;
    cursor: zoom-in;
    transition:
      border-color 180ms,
      box-shadow 180ms;
  }

  .frame:hover,
  .frame:focus-visible {
    border-color: var(--color-accent);
    box-shadow: 0 3px 12px #55442b14;
  }

  .preview-icon {
    position: absolute;
    right: 0.7rem;
    bottom: 0.7rem;
    display: grid;
    place-items: center;
    width: 2rem;
    aspect-ratio: 1;
    background: white;
    color: var(--color-text);
    border: 1px solid #d4cbb8;
    font-size: 1.15rem;
    line-height: 1;
  }

  .preview-icon svg {
    width: 1.15rem;
    height: 1.15rem;
  }

  li a svg {
    display: inline-block;
    width: 0.85em;
    height: 0.85em;
    vertical-align: -0.08em;
  }

  .caption {
    margin-top: var(--space-s);
  }

  .category {
    color: var(--color-olive);
    font-size: 0.76rem;
    letter-spacing: 0.03em;
  }

  h3 {
    margin-block: 0.3rem 0.5rem;
  }

  .caption > p:last-of-type {
    font-size: 0.96rem;
    line-height: 1.6;
  }

  ul {
    margin-top: var(--space-xs);
    font-size: var(--text-small);
  }

  @media (min-width: 54rem) {
    .featured {
      display: grid;
      grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr);
      gap: clamp(2rem, 5vw, 4rem);
      align-items: center;
      grid-column: 1 / -1;
    }

    .featured .caption {
      margin-top: 0;
    }

    .featured h3 {
      font-size: clamp(2.4rem, 4vw, 3.25rem);
    }

    .featured .caption > p:last-of-type {
      font-size: var(--text-body);
    }
  }
</style>
