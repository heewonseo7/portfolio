<script lang="ts">
  import { personalInterests } from '../data/personal';
  import Carousel from './Carousel.svelte';
  import Stamp from './Stamp.svelte';
</script>

<section>
  <div class="stamp">
    <Stamp design="octopus" width="5.5rem" rotation={4} />
  </div>
  <h2>Outside of research</h2>
  <Carousel items={personalInterests} />
</section>

<style>
  section {
    position: relative;
  }

  .stamp {
    position: absolute;
    top: 2.5rem;
    right: 22%;
    display: none;
  }

  @media (min-width: 48rem) {
    .stamp {
      display: block;
    }
  }
</style>
