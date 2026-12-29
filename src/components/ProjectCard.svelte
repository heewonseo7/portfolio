<script lang="ts">
  import type { Project } from '../data/projects';
  import Media from './Media.svelte';
  let { project, onpreview }: { project: Project; onpreview: () => void } =
    $props();
</script>

<article>
  <button
    type="button"
    class={project.backdrop}
    onclick={onpreview}
    aria-haspopup="dialog"
    aria-label="Preview {project.title}"
  >
    <Media media={project.media} thumbnail />
  </button>
  <h3>{project.title}</h3>
  <p>{project.description}</p>
</article>

<style>
  article {
    position: relative;
    min-width: 0;
    padding: 0.47rem 0.47rem 1.15rem;
    border: 1px solid #e3e5eb;
    border-radius: 0.88rem;
    box-shadow: 0 2px 5px #1c285305;
    --media-ratio: 40/21;
  }
  button {
    display: block;
    width: 100%;
    border: 0;
    border-radius: 0.5rem;
    overflow: hidden;
    aspect-ratio: 5 / 3;
    padding: 0 6.4%;
    cursor: pointer;
  }
  .aurora {
    background:
      radial-gradient(ellipse 76% 104% at 105% 90%, #8ee0ef, transparent 74%),
      radial-gradient(ellipse 55% 125% at 72% -20%, #efd2e8, transparent 75%),
      linear-gradient(130deg, #c2cdff 0%, #8885df 54%, #c9e1f2 100%);
  }
  .snow {
    background:
      radial-gradient(ellipse 83% 87% at 20% 12%, #edf5fe, transparent 74%),
      linear-gradient(150deg, #c3d9f1, #aac2dd 62%, #e3effa);
  }
  button :global(img) {
    border-radius: clamp(0.32rem, 0.65vw, 0.56rem);
    box-shadow:
      0 0 0 1px #ffffff61,
      0 0.4rem 1.25rem -0.4rem #1f245748,
      0 0.12rem 0.32rem #2228581f;
  }
  button::after {
    position: absolute;
    content: '';
    inset: 0;
  }
  h3,
  p {
    margin-inline: 0.58rem;
  }
  h3 {
    margin-top: 1.05rem;
    font-size: 1.14rem;
    font-weight: 565;
    letter-spacing: -0.023em;
  }
  p {
    margin-top: 0.28rem;
    color: var(--color-text-muted);
    font-size: 0.96rem;
    line-height: 1.45;
    letter-spacing: -0.012em;
  }
  article:is(:hover, :focus-within) {
    border-color: #c4cbdf;
    box-shadow: 0 5px 15px #1a2b580a;
  }
  article:is(:hover, :focus-within) h3 {
    color: var(--color-accent);
  }
  @media (prefers-reduced-motion: no-preference) {
    article {
      transition:
        border-color 200ms,
        box-shadow 200ms;
    }
    button :global(img) {
      transition: transform 0.45s cubic-bezier(0.2, 0.68, 0.28, 1);
    }
    article:hover button :global(img) {
      transform: scale(1.017);
    }
  }
</style>
