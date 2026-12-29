<script lang="ts">
  import SocialLinks from './SocialLinks.svelte';
  import { profile } from '../data/profile';
  import Trinkets from './Trinkets.svelte';
  const [lab, previous] = profile.experience;
</script>

<header>
  <h1>Hi, I’m {profile.name}.</h1>
  <p>
    I’m a junior at <a href="https://www.brown.edu/">Brown</a> studying applied
    math and computer science. At <a href={lab.link.href}>{lab.link.label}</a>, {profile.researchFocus}
    Previously at <a href={previous.link.href}>{previous.link.label}</a>.
  </p>
  <div class="contact"><SocialLinks includeEmail /></div>
  <Trinkets />
</header>

<style>
  header {
    display: grid;
    justify-items: center;
    text-align: center;
    padding-top: clamp(4.25rem, 8vw, 7.2rem);
    padding-bottom: clamp(1.8rem, 3.6vw, 3.6rem);
  }
  h1 {
    font-weight: 490;
    letter-spacing: -0.03em;
    word-spacing: 0.026em;
    font-size: clamp(2.25rem, 6vw, 4.3rem);
    line-height: 1.08;
  }
  p {
    margin-top: 1.4rem;
    color: #3f4147;
    max-width: 59ch;
    font-size: clamp(1.05rem, 1.56vw, 1.19rem);
    letter-spacing: -0.016em;
    line-height: 1.58;
    text-wrap: balance;
  }
  a {
    font-weight: 515;
    text-decoration: none;
  }
  a:hover {
    text-decoration: underline;
    text-decoration-thickness: 1px;
  }
  .contact {
    margin-top: 0.85rem;
  }
  @media (max-width: 36rem) {
    h1 {
      font-size: clamp(1.8rem, 8.5vw, 2.85rem);
    }
    p {
      margin-top: 1.15rem;
      line-height: 1.55;
      font-size: 1rem;
    }
    .contact {
      margin-top: 0.65rem;
    }
  }
</style>
