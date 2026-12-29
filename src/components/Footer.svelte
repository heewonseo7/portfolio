<script lang="ts">
  import SocialLinks from './SocialLinks.svelte';
  import { profile } from '../data/profile';
</script>

<footer>
  <div>
    <a class="email" href={profile.contactLinks[0].href}>
      {profile.contactLinks[0].href.replace('mailto:', '')}
    </a>
    <p>© {new Date().getFullYear()} {profile.name}</p>
  </div>
  <SocialLinks />
</footer>

<style>
  footer {
    display: flex;
    align-items: flex-start;
    gap: 1.5rem;
    padding-block: clamp(1.5rem, 3vw, 2.1rem) clamp(2.8rem, 6vw, 5rem);
    justify-content: space-between;
  }
  a {
    color: var(--color-text);
    font-weight: 535;
    letter-spacing: -0.018em;
    text-decoration-color: #c0c8d3;
    text-decoration-thickness: 1px;
  }
  a:hover {
    color: var(--color-accent);
    text-decoration-color: currentColor;
  }
  .email {
    font-size: 1.16rem;
  }
  p {
    color: var(--color-text-muted);
    font-size: 0.88rem;
    margin-top: 0.5rem;
  }
  @media (max-width: 32rem) {
    footer {
      display: grid;
      gap: 0.42rem;
    }
    div {
      display: contents;
    }
    p {
      grid-row: 3;
    }
  }
</style>
