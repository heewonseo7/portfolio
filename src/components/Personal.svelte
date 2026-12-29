<script lang="ts">
  import Cubing from './Cubing.svelte';
  import Bookshelf from './Bookshelf.svelte';
  import Dining from './Dining.svelte';
  import Pool from './Pool.svelte';

  const topics = [
    { id: 'cubing', label: 'Cubing', content: Cubing },
    { id: 'pool', label: 'Pool', content: Pool },
    { id: 'books', label: 'Books', content: Bookshelf },
    { id: 'dining', label: 'Dinner parties', content: Dining },
  ];

  function linkedTab() {
    const hash = window.location.hash.slice(1);
    return hash === 'personal'
      ? 0
      : topics.findIndex((topic) => topic.id === hash);
  }
  let current = $state(Math.max(0, linkedTab()));
  const buttons: HTMLButtonElement[] = [];
  let start: Touch | undefined;

  function followLink() {
    const index = linkedTab();
    if (index >= 0) current = index;
  }

  function select(index: number) {
    current = (index + topics.length) % topics.length;
    // Keep the chosen panel shareable without moving the page on every tap.
    history.replaceState(history.state, '', '#' + topics[current].id);
  }

  function navigate(event: KeyboardEvent) {
    let next: number;
    switch (event.key) {
      case 'ArrowLeft':
        next = current - 1;
        break;
      case 'ArrowRight':
        next = current + 1;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = topics.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    select(next);
    buttons[current].focus({ preventScroll: true });
  }

  function startSwipe(event: TouchEvent) {
    start =
      event.touches.length === 1 &&
      !(event.target instanceof Element && event.target.closest('dialog'))
        ? event.touches[0]
        : undefined;
  }

  function endSwipe(event: TouchEvent) {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    const dy = end.clientY - start.clientY;
    start = undefined;
    if (Math.abs(dx) > Math.max(55, 2 * Math.abs(dy)))
      select(current + (dx < 0 ? 1 : -1));
  }
</script>

<svelte:window onhashchange={followLink} />

<section id="personal" aria-labelledby="personal-title">
  {#each topics as topic (topic.id)}
    <span class="anchor" id={topic.id} aria-hidden="true"></span>
  {/each}
  <div class="heading">
    <h2 id="personal-title">A little more about me</h2>
    <div role="tablist" aria-label="Interests">
      {#each topics as topic, index (topic.id)}
        <button
          type="button"
          role="tab"
          id={topic.id + '-tab'}
          aria-controls={topic.id + '-panel'}
          aria-selected={index === current}
          tabindex={index === current ? 0 : -1}
          bind:this={buttons[index]}
          onclick={() => select(index)}
          onkeydown={navigate}
        >
          {topic.label}
          <svg
            aria-hidden="true"
            width="80"
            height="6"
            viewBox="0 0 80 6"
            preserveAspectRatio="none"
          >
            <path
              d="M1 4.3Q23.1 1.7 44 2.3T79 3.1M12 4Q32 2 57 3"
              stroke="currentColor"
              stroke-linecap="round"
              stroke-width="1.5"
              fill="none"
            />
          </svg>
        </button>
      {/each}
    </div>
  </div>
  <div class="panels">
    {#each topics as topic, index (topic.id)}
      <div
        role="tabpanel"
        tabindex="0"
        aria-labelledby={topic.id + '-tab'}
        id={topic.id + '-panel'}
        inert={current !== index}
        ontouchstart={startSwipe}
        ontouchend={endSwipe}
      >
        <topic.content />
      </div>
    {/each}
  </div>
</section>

<style>
  section {
    position: relative;
  }
  .anchor {
    position: absolute;
    top: 0;
  }
  .heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.5rem;
    margin-bottom: clamp(1rem, 1.85vw, 1.5rem);
  }
  h2 {
    margin: 0;
  }
  [role='tablist'] {
    display: flex;
    gap: clamp(1.4rem, 2.85vw, 2.3rem);
  }
  button {
    position: relative;
    border: 0;
    padding: 0;
    height: 44px;
    background: none;
    font: 500 clamp(1rem, 1.46vw, 1.1rem)/1.3 var(--font-body);
    color: var(--color-text-muted);
    letter-spacing: -0.015em;
    white-space: nowrap;
    cursor: pointer;
  }
  button:is([aria-selected='true'], :hover, :focus-visible) {
    color: var(--color-accent);
  }
  svg {
    width: calc(100% + 6px);
    max-width: none;
    position: absolute;
    bottom: 2px;
    left: -3px;
    transform: scaleX(0);
    transform-origin: left;
  }
  [aria-selected='true'] svg {
    transform: scaleX(1);
  }
  .panels {
    display: grid;
  }
  [role='tabpanel'] {
    display: grid;
    grid-area: 1 / 1;
    min-width: 0;
    align-content: center;
  }
  @media (min-width: 46.01rem) {
    [role='tabpanel']:not(#dining-panel) {
      align-content: start;
      padding-top: clamp(1.8rem, 3.5vw, 2.8rem);
    }
  }
  [role='tabpanel'][inert] {
    visibility: hidden;
  }
  @media (prefers-reduced-motion: no-preference) {
    [role='tabpanel']:not([inert]) {
      animation: arrive 0.23s ease-out;
    }
    [aria-selected='true'] svg {
      transition: transform 0.22s ease-out;
    }
    @keyframes arrive {
      from {
        opacity: 0;
        transform: translateX(0.45rem);
      }
    }
  }
  @media (max-width: 51rem) {
    .heading {
      align-items: flex-start;
      flex-direction: column;
      gap: 0.8rem;
      margin-bottom: 1.45rem;
    }
  }
  @media (max-width: 28rem) {
    [role='tablist'] {
      width: 100%;
      gap: 0;
      justify-content: space-between;
    }
    button {
      font-size: clamp(0.9rem, 4vw, 1rem);
    }
  }
</style>
