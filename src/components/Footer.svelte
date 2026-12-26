<script lang="ts">
  import { profile } from '../data/profile';
  import FishSchool from './FishSchool.svelte';
  import SocialLinks from './SocialLinks.svelte';
  import Stamp from './Stamp.svelte';
</script>

<footer>
  <div>
    <div class="heading">
      <h2>Thanks for stopping by!</h2>
      <Stamp design="crab" width="clamp(5rem, 7vw, 6rem)" rotation={7} />
    </div>
    <p>
      I'm always looking for new research opportunities, interesting projects,
      and people to learn from. Feel free to reach out -- I'd love to chat!
    </p>
    <SocialLinks />
    <p class="copyright">© {new Date().getFullYear()} {profile.name}</p>
  </div>
  <FishSchool />
</footer>

<style>
  footer {
    display: grid;
    gap: var(--space-m) var(--space-l);
    padding-block: var(--space-m) var(--space-l);
    overflow: clip;
  }

  .heading {
    display: flex;
    align-items: center;
    gap: var(--space-m);
    margin-bottom: var(--space-s);
  }

  h2 {
    margin-bottom: 0;
  }

  .copyright {
    margin-top: var(--space-s);
    color: var(--color-text-muted);
    font-size: var(--text-small);
  }

  @media (min-width: 60rem) {
    footer {
      grid-template-columns: 5fr 6fr;
      align-items: center;
    }
  }
</style>
