<script lang="ts">
  import { profile } from '../data/profile';
  let seattle = $state(false);
</script>

<section id="personal" aria-labelledby="personal-title">
  <div class="portrait-row">
    <div class="copy">
      <h2 id="personal-title">A little more about me</h2>
      <p>{profile.cubingStory}</p>
      <p>
        I went to <button
          type="button"
          aria-pressed={seattle}
          aria-label="Seattle photo"
          aria-controls="personal-photo"
          onclick={() => (seattle = !seattle)}
        >
          Seattle
        </button>
        {profile.competition}
      </p>
      <p>{profile.pool}</p>
    </div>
    <img
      id="personal-photo"
      src={seattle
        ? '/media/personal/space-needle.webp'
        : '/media/personal/heewon-seo.webp'}
      alt={seattle
        ? 'The Seattle Space Needle framed by trees'
        : 'Heewon Seo by the rocky coast at sunset'}
      width="800"
      height="800"
      loading="lazy"
    />
  </div>
</section>

<style>
  button {
    color: var(--color-accent);
    font: inherit;
    letter-spacing: inherit;
    padding: 0;
    background: none;
    border: none;
    cursor: pointer;
    text-decoration: underline;
    text-decoration-color: #bdc7f4;
    text-underline-offset: 0.17em;
  }
  button:hover,
  button[aria-pressed='true'] {
    text-decoration-color: currentColor;
  }
  .portrait-row {
    --portrait: 29%;
    --end: 8.5%;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .copy {
    width: 55%;
  }
  h2 {
    margin-bottom: clamp(1.2rem, 2vw, 1.65rem);
  }
  p {
    font-size: clamp(1rem, 1.45vw, 1.12rem);
    line-height: 1.58;
    color: #42474f;
    letter-spacing: -0.012em;
    max-width: 49ch;
  }
  p + p {
    margin-top: 0.88rem;
  }
  img {
    width: var(--portrait);
    margin-right: var(--end);
    height: auto;
    aspect-ratio: 4 / 4.65;
    border-radius: 50% 50% 0 0 / 43% 43% 0 0;
    object-fit: cover;
    z-index: 1;
    pointer-events: none;
  }
  @media (max-width: 59rem) {
    .portrait-row {
      --portrait: 35%;
      --end: 7%;
    }
    .copy {
      width: 54%;
    }
    img {
      aspect-ratio: 4/5;
      border-radius: 50% 50% 0 0 / 40% 40% 0 0;
    }
  }
  @media (max-width: 46rem) {
    .portrait-row {
      display: block;
      --portrait: min(49%, 15rem);
      --end: auto;
    }
    img {
      position: relative;
      margin-left: auto;
      aspect-ratio: 1;
      border-radius: 50% 50% 0 0;
    }
    .copy {
      width: 100%;
      padding-bottom: 1.8rem;
    }
    p {
      max-width: 56ch;
    }
  }
</style>
