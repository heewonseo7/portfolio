<script lang="ts">
  import { research } from '../data/research';
  import Media from './Media.svelte';
  import PassingFish from './PassingFish.svelte';
</script>

<section aria-labelledby="research-title">
  <div class="heading">
    <div>
      <h2 id="research-title">Research</h2>
      <h3>{research.organization}</h3>
      <p class="location">{research.location}</p>
    </div>
    <img
      class="specimen"
      src="/illustrations/scallop-vermilion.svg"
      alt=""
      loading="lazy"
    />
  </div>
  {#each research.experiences as experience (experience.title)}
    <article>
      <div class="copy">
        <p class="period">{experience.period}</p>
        <h4>{experience.title}</h4>
        <p>{experience.description}</p>
      </div>
      <figure>
        <Media media={experience.media} />
        <figcaption>Illustrative workflow</figcaption>
      </figure>
    </article>
  {/each}
  <PassingFish />
</section>

<style>
  section {
    background: var(--color-background);
    padding-bottom: calc(var(--space-section) / 3);
  }

  .heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-m);
    margin-bottom: var(--space-s);
  }

  h2 {
    margin-bottom: var(--space-m);
  }

  .specimen {
    width: clamp(3.5rem, 8vw, 6.5rem);
    rotate: 10deg;
  }

  .location,
  figcaption {
    color: var(--color-text-muted);
    font-size: var(--text-small);
  }

  article {
    display: grid;
    gap: var(--space-m) var(--space-l);
    padding-block: var(--space-m);
    align-items: center;
  }

  article + article {
    border-top: 1px solid var(--color-divider);
  }

  .period {
    color: var(--color-vermilion);
    font-family: var(--font-display);
    font-style: italic;
    font-size: var(--text-small);
  }

  h4 {
    margin: 0.35rem 0 0.75rem;
    font-family: var(--font-display);
    font-size: var(--text-entry-title);
    font-weight: 500;
    line-height: 1.35;
  }

  figure {
    --media-ratio: 720 / 440;
    --media-fit: contain;
    margin: 0;
  }

  figure :global(img) {
    border: 1px solid #dce4df;
  }

  figcaption {
    margin-top: 0.35rem;
    font-size: 0.78rem;
  }

  @media (min-width: 48rem) {
    article {
      grid-template-columns: 0.9fr 1.1fr;
    }
  }
</style>
