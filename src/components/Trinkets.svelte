<script lang="ts">
  const illustration = '/illustrations/ink-shelf.webp';
</script>

<nav aria-label="Little things about me">
  <img src={illustration} alt="" width="2172" height="724" />
  <img
    class="minx"
    src="/illustrations/ink-megaminx.svg"
    alt=""
    width="430"
    height="724"
  />
  <a href="#projects" class="tin" aria-label="Selected projects"></a>
  <a href="#books" class="books" aria-label="My bookshelf"></a>
  <a href="#personal" class="orb" aria-label="Pool"></a>
  <a href="#dining" class="cup" aria-label="At the table"></a>
  <a href="#personal" class="puzzle" aria-label="My speedcubing story"></a>
  <svg
    viewBox="0 0 2172 724"
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    stroke-width="8"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <g class="steam">
      <path d="M1496 246c28-31-31-41 0-80" />
      <path d="M1553 245c32-34-38-46 5-99" />
    </g>
    <g class="spark">
      <path d="M1230 218q30-2 34-36 2 33 32 35-27 3-31 34-6-29-35-33Z" />
    </g>
    <path class="rays" d="M67 246l-32-23m66 7-17-46m57 34 1-28" />
    <path class="page" d="M582 284l86-56 192 12m-250 1 58-45 153 25" />
    <path class="turn" d="M2068 237q60 32 66 94m-21-98q35 15 47 56" />
  </svg>
</nav>

<style>
  nav {
    width: min(100%, 34rem);
    aspect-ratio: 2172/491;
    position: relative;
    color: #1728df;
    margin-top: clamp(0.7rem, 1.6vw, 1.2rem);
  }
  img,
  svg {
    position: absolute;
    inset: -18% auto auto 0;
    width: 100%;
    height: auto;
    pointer-events: none;
  }
  img:first-child {
    clip-path: inset(23% 19.797% 0 0);
  }
  .minx {
    left: auto;
    right: 0;
    width: 19.797%;
  }
  a {
    position: absolute;
    top: 23%;
    height: 68%;
    border-radius: 0.45rem;
  }
  .tin {
    left: 0;
    width: 22%;
  }
  .books {
    left: 22%;
    width: 22%;
  }
  .orb {
    left: 45.5%;
    width: 13.2%;
    top: 29.3%;
    height: auto;
    aspect-ratio: 1;
  }
  .cup {
    left: 60%;
    width: 20%;
  }
  .puzzle {
    left: 81%;
    width: 19%;
  }
  .rays,
  .page,
  .spark,
  .turn {
    opacity: 0;
  }
  .tin:is(:hover, :focus-visible) ~ svg .rays,
  .books:is(:hover, :focus-visible) ~ svg .page,
  .orb:is(:hover, :focus-visible) ~ svg .spark,
  .puzzle:is(:hover, :focus-visible) ~ svg .turn {
    opacity: 1;
  }
  @media (prefers-reduced-motion: no-preference) {
    .steam path {
      stroke-dasharray: 155;
      animation: curl 2.1s 2 2.2s both;
    }
    .steam path + path {
      animation-delay: 2.66s;
    }
    .cup:is(:hover, :focus-visible) ~ svg .steam path {
      animation: pour 1.55s 2 both;
    }
    .cup:is(:hover, :focus-visible) ~ svg .steam path + path {
      animation-delay: 0.37s;
    }
    .spark,
    .turn,
    .rays,
    .page {
      stroke-dasharray: 325;
      stroke-dashoffset: 325;
      transition:
        opacity 160ms,
        stroke-dashoffset 0.45s ease-out;
    }
    nav:has(a:is(:hover, :focus-visible)) :is(.turn, .page, .rays, .spark) {
      stroke-dashoffset: 0;
    }
  }
  @keyframes curl {
    0% {
      opacity: 0.15;
      stroke-dashoffset: 155;
      transform: translateY(9px);
    }
    35% {
      opacity: 1;
    }
    65% {
      opacity: 0.94;
    }
    100% {
      opacity: 0;
      stroke-dashoffset: -106;
      transform: translateY(-45px);
    }
  }
  @keyframes pour {
    from {
      stroke-dashoffset: 155;
    }
    60% {
      stroke-dashoffset: 0;
    }
    to {
      opacity: 0;
      stroke-dashoffset: -130;
      transform: translateY(-36px);
    }
  }
</style>
