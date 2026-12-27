<script lang="ts">
  let flipped = $state(false);
</script>

<button
  class={['postcard', { flipped }]}
  type="button"
  onclick={() => (flipped = !flipped)}
  aria-label={flipped ? 'Show postcard front' : 'Turn postcard over'}
  aria-pressed={flipped}
>
  {#if flipped}
    <div class="back">
      <img
        src="/illustrations/providence-postmark-red.svg"
        alt=""
        loading="lazy"
      />
      <p>Greetings from Providence!</p>
      <span>Hope to see you around.</span>
      <span class="signature">Heewon</span>
    </div>
  {:else}
    <img
      src="/illustrations/providence-postcard.svg"
      alt="Illustrated postcard from Providence with a school of fish and a red sun"
      loading="lazy"
    />
  {/if}
</button>

<style>
  .postcard {
    width: 100%;
    aspect-ratio: 660 / 420;
    padding: 0;
    background: #f9f4e7;
    border: 0;
    cursor: pointer;
    rotate: 3deg;
    box-shadow: 0 2px 10px #414a5020;
    transition:
      rotate 250ms ease,
      translate 250ms ease;
  }

  .postcard:hover {
    rotate: 0deg;
    translate: 0 -0.25rem;
  }

  .postcard.flipped {
    rotate: -2deg;
  }

  .postcard > img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  .back {
    position: relative;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 0.75rem;
    overflow: hidden;
    text-align: left;
    padding: 1.25rem;
    color: var(--color-accent);
    border: 1px solid #c6bda6;
    font: 1.1rem var(--font-menu);
  }

  .back img {
    position: absolute;
    top: 0.5rem;
    right: 0.5rem;
    width: 28%;
    opacity: 0.8;
  }

  .back p {
    font-size: clamp(1rem, 3vw, 1.5rem);
  }

  .signature {
    font-style: italic;
    font-size: 1.3em;
  }

  @media (prefers-reduced-motion: reduce) {
    .postcard {
      transition: none;
    }
  }
</style>
