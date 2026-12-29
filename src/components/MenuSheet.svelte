<script lang="ts">
  import type { DinnerMenu } from '../data/dining';
  let { menu }: { menu: DinnerMenu } = $props();
</script>

<span class="paper" aria-hidden="true">
  {#if 'image' in menu.artwork}
    <img
      src={menu.artwork.image}
      alt=""
      width="1103"
      height="1426"
      loading="lazy"
    />
  {:else}
    <img class="ink" src="/illustrations/octopus.svg" alt="" loading="lazy" />
    <svg viewBox="0 0 100 129.4">
      <text
        x="-69"
        y="30.5"
        transform="rotate(-90)"
        textLength="59"
        lengthAdjust="spacingAndGlyphs"
      >
        {menu.artwork.printedDate}
      </text>
      <path d="M24 72V120" stroke="currentColor" stroke-width=".35" />
    </svg>
    <span class="courses">
      {#each menu.courses as course (course.name)}
        <span class="course">{course.name}</span>
        {#each course.dishes as dish (dish.title)}
          <i>{dish.title}</i>
          <span>{dish.ingredients.replace(' •\n', '\n')}</span>
        {/each}
      {/each}
    </span>
  {/if}
</span>

<style>
  .paper {
    display: block;
    width: 100%;
    aspect-ratio: 1103/1426;
    container-type: inline-size;
    position: relative;
    color: #393735;
    background: white;
    font-family: var(--font-menu);
    overflow: hidden;
  }
  .paper > * {
    position: absolute;
    inset: 0;
    width: 100%;
    height: auto;
  }
  .paper .ink {
    inset: 9% auto auto 7%;
    width: 104%;
    max-width: none;
    opacity: 0.19;
    filter: grayscale(1);
    transform: rotate(-18deg);
  }
  text {
    font-size: 22px;
    fill: currentColor;
  }
  .paper .courses {
    inset: auto 10% 7% auto;
    width: 65%;
    text-align: right;
    font-size: 2.72cqw;
    line-height: 1.28;
    letter-spacing: 0.1em;
    white-space: pre-line;
  }
  .courses > * {
    display: block;
  }
  .course {
    font: 750 2.9cqw/1.3 var(--font-body);
    letter-spacing: 0.21em;
    text-transform: uppercase;
    margin: 3.9cqw 0 1cqw;
  }
  i {
    font-weight: 700;

    white-space: nowrap;
  }
  i:not(.course + i) {
    margin-top: 3cqw;
  }
</style>
