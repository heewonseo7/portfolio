<script lang="ts">
  import { profile } from '../data/profile';
  let seattle = $state(false);
</script>

<div class="story">
  <div>
    <p>{profile.cubingStory}</p>
    <p>
      At my peak in Megaminx, I ranked 2nd in the US and in the top 5 worldwide.
      After winning bronze at the 2022 North American Championships and 2023 US
      Nationals, I went to <button
        type="button"
        aria-label="Seattle photo"
        aria-pressed={seattle}
        aria-controls="personal-photo"
        onclick={() => (seattle = !seattle)}
      >
        Seattle
      </button> for the 2025 World Championships. I averaged 29.93 seconds in the
      final and came home with bronze again.
    </p>
    <p>
      I used to be sponsored by <a
        href={profile.sponsor.href}
        target="_blank"
        rel="noreferrer"
      >
        {profile.sponsor.label}
      </a>, one of the largest speedcubing retailers in the US. I compete less
      these days, but I still love the excuse to travel and catch up with
      friends.
    </p>
    <p class="results">
      <a href={profile.wca.href} target="_blank" rel="noreferrer">
        {profile.wca.label}
      </a>
    </p>
  </div>
  <img
    id="personal-photo"
    src={seattle
      ? '/media/personal/space-needle.webp'
      : '/media/personal/heewon-cubing.webp'}
    alt={seattle
      ? 'The Seattle Space Needle framed by trees'
      : 'Heewon Seo solving a Megaminx at a speedcubing competition'}
    width="1296"
    height="865"
    loading="lazy"
  />
</div>

<style>
  .story {
    display: grid;
    grid-template-columns: 49% 45%;
    gap: 6%;
    align-items: center;
  }
  p {
    font-size: clamp(1rem, 1.45vw, 1.12rem);
    line-height: 1.58;
    letter-spacing: -0.012em;
    color: #42474f;
  }
  p + p {
    margin-top: 0.9rem;
  }
  .results {
    margin-top: 1.35rem;
    font-weight: 520;
  }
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
  img {
    width: 100%;
    height: auto;
    aspect-ratio: 1296/865;
    border-radius: 0.65rem;
    object-fit: cover;
    object-position: center 36%;
  }
  @media (max-width: 59rem) and (min-width: 46.01rem) {
    img {
      aspect-ratio: 1.05;
    }
  }
  @media (max-width: 46rem) {
    .story {
      display: flex;
      flex-direction: column;
      gap: 1.7rem;
    }
    img {
      max-width: 30rem;
    }
  }
</style>
