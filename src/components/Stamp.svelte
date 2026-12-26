<script module lang="ts">
  const dimensions = {
    crab: [258, 300],
    octopus: [260, 314],
    'sardine-tin': [258, 300],
    sardines: [322, 230],
    scallop: [252, 300],
  };
</script>

<script lang="ts">
  interface Props {
    design: keyof typeof dimensions;
    width: string;
    rotation: number;
  }

  let { design, width, rotation }: Props = $props();

  const [intrinsicWidth, intrinsicHeight] = $derived(dimensions[design]);
</script>

<img
  src="/illustrations/{design}-patterned-stamp.svg"
  alt=""
  width={intrinsicWidth}
  height={intrinsicHeight}
  loading="lazy"
  style:width
  style:--rotation="{rotation}deg"
/>

<style>
  img {
    height: auto;
    rotate: var(--rotation);
  }

  @media (prefers-reduced-motion: no-preference) {
    img {
      transition:
        rotate 300ms ease-out,
        translate 300ms ease-out;
    }

    img:hover {
      rotate: calc(var(--rotation) + 5deg);
      translate: 0 -0.375rem;
    }
  }
</style>
