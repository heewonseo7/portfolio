<script lang="ts">
  import { projects, type Project } from '../data/projects';
  import ProjectCard from './ProjectCard.svelte';
  import ProjectPreview from './ProjectPreview.svelte';

  let selectedProject = $state<Project | undefined>();
</script>

<section id="projects" aria-labelledby="projects-title">
  <h2 id="projects-title">Selected projects</h2>
  <div class="grid">
    {#each projects as project (project.title)}
      <ProjectCard {project} onpreview={() => (selectedProject = project)} />
    {/each}
  </div>
  <ProjectPreview
    project={selectedProject}
    onclose={() => (selectedProject = undefined)}
  />
</section>

<style>
  section {
    padding-top: clamp(2.1rem, 3vw, 3rem);
  }
  h2 {
    margin-bottom: clamp(1.45rem, 2.6vw, 2rem);
  }
  .grid {
    display: grid;
    gap: clamp(1.35rem, 2.55vw, 2rem);
  }
  @media (min-width: 40rem) {
    .grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
</style>
