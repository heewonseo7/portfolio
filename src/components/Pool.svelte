<script lang="ts">
  import { profile } from '../data/profile';
</script>

<div>
  <p>
    {profile.pool}
    If you’re in Providence,
    <a href={profile.contactLinks[0].href + '?subject=A%20game%20of%20pool'}>
      let’s play
    </a>.
  </p>
  <img
    src="/illustrations/pool-rack.svg"
    alt="A blue ink sketch of a rack of pool balls"
    width="400"
    height="360"
    loading="lazy"
  />
</div>

<style>
  div {
    display: grid;
    align-items: center;
    grid-template-columns: 55% 40%;
    gap: 5%;
  }
  p {
    max-width: 22ch;
    font: italic clamp(1.7rem, 2.8vw, 2.25rem)/1.3 var(--font-menu);
    letter-spacing: -0.018em;
    text-wrap: balance;
  }
  a {
    text-decoration-thickness: 1px;
  }
  img {
    width: 100%;
    height: auto;
    max-width: 24rem;
  }
  @media (max-width: 46rem) {
    div {
      display: flex;
      flex-direction: column;
      gap: 1.6rem;
    }
    p {
      text-align: center;
      font-size: 1.6rem;
    }
    img {
      width: min(95%, 21rem);
    }
  }
</style>
