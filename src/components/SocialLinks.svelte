<script lang="ts">
  import { profile } from '../data/profile';

  let { includeEmail = false }: { includeEmail?: boolean } = $props();
</script>

<nav aria-label={includeEmail ? 'Contact' : 'Social profiles'}>
  {#each profile.contactLinks as link (link.icon)}
    {#if includeEmail || link.icon !== 'email'}
      <a
        href={link.href}
        aria-label={link.label}
        title={link.label}
        target={link.icon === 'email' ? undefined : '_blank'}
        rel="noreferrer"
      >
        <svg aria-hidden="true" width="22" height="22">
          <use href="/icons.svg#{link.icon}" />
        </svg>
      </a>
    {/if}
  {/each}
</nav>

<style>
  nav {
    display: flex;
    gap: 0.28rem;
    margin-inline: -0.68rem;
  }
  a {
    display: grid;
    place-items: center;
    width: 2.75rem;
    height: 2.75rem;
    color: var(--color-text);
    border-radius: 0.45rem;
  }
  a:hover,
  a:focus-visible {
    color: var(--color-accent);
  }
  @media (prefers-reduced-motion: no-preference) {
    a {
      transition: color 150ms;
    }
  }
</style>
