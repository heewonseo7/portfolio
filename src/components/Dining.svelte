<script lang="ts">
  import { menus, plates, type DinnerMenu, type Dish } from '../data/dining';
  import { profile } from '../data/profile';
  import DinnerPreview from './DinnerPreview.svelte';
  import MenuSheet from './MenuSheet.svelte';

  let preview = $state<DinnerMenu | Dish>();
</script>

<section id="dining" aria-labelledby="dining-title">
  <div class="intro">
    <div>
      <h2 id="dining-title">At the table</h2>
      <p>
        My brother and I throw dinner parties together. We went all in on
        seafood in October. In November, we made duck à l’orange and lemon tart.
      </p>
      <p>
        My favorite restaurant is <a
          href="https://www.restaurantlegende.com/en"
          target="_blank"
          rel="noreferrer"
        >
          Légende
        </a>
        in Québec City. If you know a place worth a trip for dessert,
        <a
          href={profile.contactLinks[0].href +
            '?subject=A%20restaurant%20to%20try'}
        >
          tell me about it
        </a>.
      </p>
    </div>
    <div class="menus">
      {#each menus as menu (menu.date)}
        <button
          type="button"
          aria-label={'Open menu for ' + menu.date}
          onclick={() => (preview = menu)}
        >
          <span class="sheet"><MenuSheet {menu} /></span>
          {menu.date}
        </button>
      {/each}
    </div>
  </div>

  <div class="plates">
    {#each plates as dish (dish.title)}
      <button
        type="button"
        aria-label={'View ' + dish.caption}
        onclick={() => (preview = dish)}
      >
        <img
          src={dish.image}
          alt=""
          width="1248"
          height="1248"
          loading="lazy"
        />
        {dish.caption}
      </button>
    {/each}
  </div>

  <DinnerPreview {preview} onclose={() => (preview = undefined)} />
</section>

<style>
  .intro {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2rem;
  }
  h2 {
    margin-bottom: 1.2rem;
  }
  .intro p {
    font-size: clamp(1rem, 1.5vw, 1.09rem);
    max-width: 32rem;
    text-wrap: balance;
    letter-spacing: -0.012em;
    color: #42474f;
  }
  .intro a {
    white-space: nowrap;
  }
  p + p {
    margin-top: 0.8rem;
  }
  button {
    padding: 0;
    border: none;
    color: inherit;
    background: none;
    font: inherit;
    cursor: zoom-in;
  }
  button:hover,
  button:focus-visible {
    color: var(--color-accent);
  }
  .menus {
    display: flex;
    flex: none;
    gap: clamp(1.5rem, 4vw, 3rem);
    margin-right: 4%;
    font-size: 0.84rem;
    color: var(--color-text-muted);
  }
  .sheet {
    display: block;
    width: clamp(8rem, 13.25vw, 9.75rem);
    margin: 0 auto 1.2rem;
    box-shadow:
      0 0 0 1px #1a23340d,
      1px 2px 3px #1822350d,
      2px 9px 18px -6px #13224238;
    transform: rotate(-5deg);
  }
  .menus button + button .sheet {
    transform: rotate(4deg);
  }
  .plates {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    align-items: start;
    gap: 1.6%;
    margin-top: clamp(1.8rem, 3vw, 2.75rem);
    font: italic clamp(1.12rem, 1.9vw, 1.4rem)/1.15 var(--font-menu);
    text-wrap: balance;
  }
  img {
    width: 100%;
    height: auto;
  }
  .plates img {
    margin-bottom: 0.6rem;
  }
  @media (hover: hover) and (prefers-reduced-motion: no-preference) {
    .sheet,
    .plates img {
      transition: transform 0.25s ease;
    }
    .menus button:is(:hover, :focus-visible) .sheet {
      transform: translateY(-0.32rem);
    }
    .plates button:is(:hover, :focus-visible) img {
      transform: translateY(-0.2rem) scale(1.035);
    }
  }
  @media (max-width: 55rem) {
    .menus {
      margin-right: 0;
    }
  }
  @media (max-width: 46rem) {
    .intro {
      flex-direction: column;
      align-items: stretch;
    }
    .intro p {
      max-width: none;
    }
    .menus {
      justify-content: center;
      gap: 9vw;
    }
    .sheet {
      width: min(33vw, 9rem);
      margin-bottom: 1rem;
    }
  }
  @media (max-width: 34rem) {
    .plates {
      font-size: 1.03rem;
      gap: 0;
    }
    .menus {
      font-size: 0.78rem;
    }
  }
</style>
