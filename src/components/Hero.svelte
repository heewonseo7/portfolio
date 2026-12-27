<script lang="ts">
  import { profile } from '../data/profile';
  import SocialLinks from './SocialLinks.svelte';

  let plateAngle = $state(0);
</script>

<section>
  <div class="menu">
    <div class="emblem"></div>

    <div>
      <p class="aside">Hello! I’m</p>
      <h1>{profile.name}</h1>
    </div>

    <hr />

    <div>
      {#each profile.education as line (line)}
        <p>{line}</p>
      {/each}
    </div>

    <div>
      <p class="aside">Interested in</p>
      {#each profile.interests as interest (interest)}
        <p>{interest}</p>
      {/each}
    </div>

    <div>
      {#each profile.experience as { introduction, link, note } (link.label)}
        <p>
          {introduction}
          <a href={link.href} target="_blank">{link.label}</a>
          {note}
        </p>
      {/each}
    </div>

    <div class="contact">
      <SocialLinks />
    </div>
  </div>

  <button
    class="plate"
    type="button"
    aria-label="Turn the sardine plate"
    onclick={() => (plateAngle += 20)}
    style:--plate-angle="{plateAngle}deg"
  >
    <img src="/illustrations/sardine-plate.svg" alt="" />
  </button>

  <div class="activities">
    <h2>At Brown</h2>
    <ul>
      {#each profile.brownActivities as activity (activity.description)}
        <li>
          {activity.description}
          {#if activity.link}
            <a href={activity.link.href} target="_blank">
              {activity.link.label}
            </a>
          {/if}
          {#if activity.icon}
            <img src={activity.icon} alt="" />
          {/if}
        </li>
      {/each}
    </ul>
  </div>
</section>

<style>
  section {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-m);
    padding-block: var(--space-m);
    overflow: hidden;
    background: url('/illustrations/gingham-tile.svg') 0 0 / 8rem;
  }

  .menu,
  .activities {
    --color-text: #292b29;
    --color-accent: #2d61aa;

    background: var(--color-background);
    outline: 1px solid var(--color-accent);
    outline-offset: -0.75rem;
    box-shadow: 0 1px 6px rgb(41 43 41 / 0.1);
    color: var(--color-text);
    font-family: var(--font-menu);
    font-size: 1.0625rem;
  }

  .menu {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    gap: 0.875rem;
    justify-self: center;
    width: min(100%, 26.25rem);
    aspect-ratio: 4 / 5;
    padding: 1.75rem 1.5rem 1.25rem;
    line-height: 1.4;
    text-align: center;
  }

  /* Masked to take the menu's ink color; the offset copy thickens fine lines. */
  .emblem {
    width: 5.25rem;
    aspect-ratio: 485 / 346;
    background: var(--color-accent);
    mask:
      url('/illustrations/shrimp.svg') 0 0 / contain no-repeat,
      url('/illustrations/shrimp.svg') 0.5px 0.5px / contain no-repeat;
  }

  .aside {
    font-size: 1.25em;
    font-style: italic;
    line-height: 1.3;
  }

  h1 {
    font-family: inherit;
    font-size: 3rem;
    white-space: nowrap;
  }

  hr {
    width: 5rem;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--color-accent);
  }

  .menu a,
  .activities a {
    text-decoration-color: rgb(from currentColor r g b / 0.35);
    text-decoration-thickness: 1px;
    transition: text-decoration-color 150ms;
  }

  .menu a:hover {
    text-decoration-color: currentColor;
  }

  .menu :global(a:hover) {
    color: var(--color-accent);
  }

  .contact :global(ul) {
    margin: 0;
  }

  .contact :global(svg) {
    width: 1.25rem;
    height: 1.25rem;
  }

  .plate,
  .activities {
    grid-area: 2 / 1;
  }

  .plate {
    justify-self: end;
    border: 0;
    background: none;
    padding: 0;
    cursor: pointer;
    rotate: var(--plate-angle);
    width: 15.5rem;
    max-width: none;
    margin-right: calc(-1 * var(--page-margin));
    translate: 18%;
  }

  @media (prefers-reduced-motion: no-preference) {
    .plate {
      transition: rotate 450ms cubic-bezier(0.2, 0.7, 0.2, 1);
    }
  }

  .activities {
    position: relative;
    align-self: end;
    justify-self: start;
    padding: 1.75rem 2rem;
    rotate: -3deg;
  }

  h2 {
    margin-bottom: 0.75rem;
    padding-bottom: var(--space-xs);
    border-bottom: 1px solid var(--color-accent);
    color: var(--color-vermilion);
    font-family: inherit;
    font-size: var(--text-subheading);
    font-style: italic;
    line-height: 1.3;
  }

  .activities ul {
    line-height: 1.7;
  }

  .activities img {
    display: inline-block;
    width: 1.3em;
    margin-left: 0.25em;
    vertical-align: -0.25em;
  }

  @media (min-width: 60rem) {
    section {
      grid-template-columns: 1fr 40vw;
      padding-right: 0;
    }

    .menu {
      justify-self: start;
    }

    .plate,
    .activities {
      grid-area: 1 / 2;
    }

    .plate {
      align-self: start;
      width: clamp(28rem, 38vw, 33rem);
      margin: calc(-1 * var(--space-m)) 0 0;
      translate: 8% -12%;
    }

    .activities {
      justify-self: end;
      width: max-content;
      margin: 0 min(24.75rem, 40vw - 10.25rem) 3rem 0;
    }
  }
</style>
