<script lang="ts">
  import type { Project } from '../data/projects';
  import Media from './Media.svelte';

  let { project }: { project: Project } = $props();
</script>

<article>
  <div class="frame">
    <Media media={project.media} />
  </div>

  <div class="caption">
    <h3>{project.title}</h3>
    <ul>
      {#each project.links as link (link.label)}
        <li>
          <a
            href={link.href}
            target="_blank"
            title={link.label}
            aria-label="{link.label}: {project.title}"
          >
            <svg aria-hidden="true">
              <use href="/icons.svg#{link.icon}" />
            </svg>
          </a>
        </li>
      {/each}
    </ul>
  </div>
  <p>{project.description}</p>
</article>

<style>
  .frame {
    --media-ratio: 16 / 10;

    padding: 6px;
    border: 1px solid var(--color-frame);
    background: var(--color-background);
    transition: border-color 200ms;
  }

  article:hover .frame {
    border-color: var(--color-accent);
  }

  .caption {
    display: flex;
    align-items: start;
    justify-content: space-between;
    gap: var(--space-s);
    margin-block: var(--space-s) 0.25rem;
  }

  ul {
    display: flex;
    margin-right: calc(-1 * var(--space-xs));
  }

  a {
    display: block;
    padding: 0.25rem var(--space-xs);
    transition: color 150ms;
  }

  svg {
    width: 1.25rem;
    height: 1.25rem;
  }
</style>
