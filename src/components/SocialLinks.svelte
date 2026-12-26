<script lang="ts">
  import { profile } from '../data/profile';
</script>

<ul>
  {#each profile.contactLinks as link (link.label)}
    <li>
      <a href={link.href} target="_blank" aria-label={link.label}>
        <svg aria-hidden="true">
          <use href="/icons.svg#{link.icon}" />
        </svg>
      </a>
    </li>
  {/each}
</ul>

<style>
  ul {
    display: flex;
    gap: var(--space-xs);
    margin: var(--space-s) 0 0 calc(-1 * var(--space-xs));
  }

  a {
    display: block;
    padding: var(--space-xs);
    transition: color 150ms;
  }

  svg {
    width: 1.5rem;
    height: 1.5rem;
  }
</style>
