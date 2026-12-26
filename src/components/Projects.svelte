<script lang="ts">
  import { projects } from '../data/projects';
  import ProjectCard from './ProjectCard.svelte';
  import Stamp from './Stamp.svelte';
</script>

<section>
  <img src="/illustrations/octopus.svg" alt="" loading="lazy" />
  <div class="stamp">
    <Stamp design="scallop" width="5.75rem" rotation={-8} />
  </div>
  <h2>Selected projects</h2>

  <div class="grid">
    {#each projects as project (project.title)}
      <ProjectCard {project} />
    {/each}
  </div>
</section>

<style>
  section {
    position: relative;
    overflow: clip;
  }

  img {
    position: absolute;
    top: 0;
    right: 0;
    width: 10rem;
    aspect-ratio: 487 / 462;
    translate: 22%;
  }

  .stamp {
    position: absolute;
    bottom: 20%;
    left: -1rem;
    display: none;
  }

  h2 {
    margin-top: 8rem;
  }

  .grid {
    display: grid;
    gap: 3rem 1.5rem;
  }

  @media (min-width: 40rem) {
    .grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (min-width: 48rem) {
    img {
      width: 20rem;
    }

    h2 {
      margin-top: 10rem;
    }
  }

  @media (min-width: 80rem) {
    .stamp {
      display: block;
    }
  }
</style>
