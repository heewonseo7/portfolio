<script lang="ts">
  import { profile } from '../data/profile';
  import FishSchool from './FishSchool.svelte';
  import SocialLinks from './SocialLinks.svelte';
  import Postcard from './Postcard.svelte';
</script>

<footer>
  <div class="contact">
    <h2>Thanks for stopping by!</h2>
    <p>
      I'm always looking for new research opportunities, interesting projects,
      and people to learn from. Feel free to reach out -- I'd love to chat!
    </p>
    <SocialLinks />
    <p class="copyright">© {new Date().getFullYear()} {profile.name}</p>
  </div>
  <div class="postcard-wrap">
    <Postcard />
  </div>
  <div class="fish-wrap">
    <FishSchool compact />
  </div>
</footer>

<style>
  footer {
    display: grid;
    gap: var(--space-m) var(--space-l);
    padding-block: clamp(2.5rem, 6vw, 5rem) 0;
    background: #edf3f6;
    overflow: clip;
  }

  .contact {
    align-self: center;
  }

  h2 {
    margin-bottom: var(--space-s);
  }

  .copyright {
    margin-top: var(--space-s);
    color: var(--color-text-muted);
    font-size: var(--text-small);
  }

  .postcard-wrap {
    width: min(100%, 23rem);
    justify-self: center;
  }

  .fish-wrap {
    min-width: 0;
    grid-column: 1 / -1;
  }

  @media (min-width: 54rem) {
    footer {
      grid-template-columns: 1.1fr 0.9fr;
    }

    .postcard-wrap {
      justify-self: end;
    }
  }
</style>
