<script lang="ts">
  import { research } from '../data/research';
  import Media from './Media.svelte';
  import Stamp from './Stamp.svelte';
</script>

<section>
  <div class="tin-stamp">
    <Stamp design="sardine-tin" width="6.25rem" rotation={6} />
  </div>
  <div class="sardines-stamp">
    <Stamp design="sardines" width="7.5rem" rotation={-5} />
  </div>

  <h2>
    Research
    <img src="/illustrations/scallop-vermilion.svg" alt="" />
  </h2>

  <h3>{research.organization}</h3>
  <p class="location">{research.location}</p>

  {#each research.experiences as experience (experience.title)}
    <article>
      <div>
        <p class="period">{experience.period}</p>
        <h4>{experience.title}</h4>
        <p>{experience.description}</p>
      </div>
      <Media media={experience.media} />
    </article>
  {/each}
</section>

<style>
  section {
    position: relative;
  }

  .tin-stamp,
  .sardines-stamp {
    position: absolute;
    display: none;
  }

  .tin-stamp {
    top: 4rem;
    right: 17%;
  }

  .sardines-stamp {
    bottom: calc(var(--space-section) / 2 + 3.5rem);
    left: 32%;
  }

  h2 {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: var(--space-m);
  }

  h2 img {
    width: 1em;
    aspect-ratio: 445 / 408;
  }

  .location {
    margin-top: 0.25rem;
    color: var(--color-text-muted);
    font-size: var(--text-small);
  }

  article {
    --media-fit: contain;

    display: grid;
    gap: var(--space-m) var(--space-l);
    padding-block: var(--space-m);
  }

  article + article {
    border-top: 1px solid var(--color-divider);
  }

  .period {
    color: var(--color-vermilion);
    font-family: var(--font-display);
    font-style: italic;
  }

  h4 {
    margin: 0.25rem 0 0.75rem;
    font-size: var(--text-entry-title);
    font-weight: 500;
    line-height: 1.35;
    text-wrap: balance;
  }

  @media (min-width: 48rem) {
    article {
      grid-template-columns: 1fr 1fr;
      padding-block: 3rem;
    }

    .tin-stamp {
      display: block;
    }
  }

  @media (min-width: 70rem) {
    .sardines-stamp {
      display: block;
    }
  }
</style>
