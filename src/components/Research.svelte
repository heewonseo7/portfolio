<script lang="ts">
  import { profile } from '../data/profile';
  import { research } from '../data/research';
</script>

<div class="work">
  <section id="experience" aria-labelledby="experience-title">
    <h2 id="experience-title">Experience</h2>
    <ul>
      {#each profile.experience as job (job.link.href)}
        <li class="position">
          <div class="logo">
            <img src={job.logo} alt="" loading="lazy" />
          </div>
          <div>
            <h3>{job.role}</h3>
            <a class="company" href={job.link.href}>
              {job.link.label}{job.note ? ' (' + job.note + ')' : ''}
            </a>
            <p class="period">{job.period}</p>
          </div>
        </li>
      {/each}
    </ul>
  </section>
  <section id="research" aria-labelledby="research-title">
    <h2 id="research-title">Research</h2>
    <ul>
      {#each research as study (study.title)}
        <li>
          <h3>
            {#if study.href}
              <a href={study.href} target="_blank" rel="noreferrer">
                {study.title}
              </a>
            {:else}
              {study.title}
            {/if}
          </h3>
          <p>{study.description}</p>
        </li>
      {/each}
    </ul>
  </section>
</div>

<style>
  .work {
    display: grid;
    grid-template-columns: 40fr 60fr;
    column-gap: clamp(2rem, 5vw, 4rem);
  }
  h2 {
    margin-bottom: clamp(1.5rem, 3vw, 2.1rem);
  }
  ul {
    display: grid;
    gap: 1.9rem;
  }
  .position {
    display: grid;
    grid-template-columns: clamp(3.4rem, 5vw, 4rem) 1fr;
    gap: clamp(0.9rem, 1.6vw, 1.25rem);
    align-items: start;
  }
  .logo {
    display: grid;
    place-items: center;
    margin-top: 0.15rem;
    aspect-ratio: 1;
    border-radius: 0.42rem;
  }
  .logo img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    border-radius: inherit;
  }
  h3 {
    font-size: 1.16rem;
    line-height: 1.3;
    letter-spacing: -0.022em;
  }

  a {
    text-decoration-color: #c6cbd4;
    text-decoration-thickness: 1px;
    color: inherit;
  }
  a:hover {
    color: var(--color-accent);
    text-decoration-color: currentColor;
  }
  p {
    margin-top: 0.44rem;
    line-height: 1.55;
    color: #42474f;
    letter-spacing: -0.012em;
  }
  .position h3 {
    font-size: 1.12rem;
    font-weight: 620;
    letter-spacing: -0.018em;
  }
  .company {
    display: inline-block;
    text-decoration: none;
    margin-top: 0.14rem;
    line-height: 1.42;
    letter-spacing: -0.012em;
  }
  .company:hover {
    text-decoration: underline;
  }
  .period {
    margin-top: 0.04rem;
    color: var(--color-text-muted);
    font-size: 0.94rem;
    line-height: 1.45;
  }
  @media (max-width: 49rem) {
    .work {
      grid-template-columns: 1fr;
    }
    ul {
      gap: 1.55rem;
    }
    section + section {
      padding-top: 1.4rem;
    }
  }
</style>
