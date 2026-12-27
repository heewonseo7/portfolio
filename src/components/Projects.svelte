<script lang="ts">
  import { projects, type Project } from '../data/projects';
  import ProjectCard from './ProjectCard.svelte';
  import ProjectPreview from './ProjectPreview.svelte';

  let selectedProject = $state<Project | undefined>();
</script>

<section aria-labelledby="projects-title">
  <div class="heading">
    <h2 id="projects-title">Selected projects</h2>
    <img
      src="/illustrations/octopus-patterned-stamp.svg"
      alt=""
      loading="lazy"
    />
  </div>
  <div class="grid">
    {#each projects as project, i (project.title)}
      <ProjectCard
        {project}
        featured={i === 0}
        onpreview={() => (selectedProject = project)}
      />
    {/each}
  </div>
  <ProjectPreview
    project={selectedProject}
    onclose={() => (selectedProject = undefined)}
  />
</section>

<style>
  section {
    background: var(--color-paper);
    border-block: 1px solid #e5dac5;
  }

  .heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: var(--space-m);
    gap: var(--space-s);
  }

  h2 {
    color: var(--color-olive);
    margin: 0;
  }

  .heading img {
    width: clamp(3.5rem, 6vw, 5rem);
    rotate: 7deg;
  }

  .grid {
    display: grid;
    gap: 2.5rem 1.5rem;
  }

  @media (min-width: 40rem) {
    .grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (min-width: 54rem) {
    .grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 3rem 1.5rem;
    }
  }
</style>
