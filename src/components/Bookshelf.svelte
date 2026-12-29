<script lang="ts">
  import { books } from '../data/books';
</script>

<section id="books" aria-labelledby="books-title">
  <h2 id="books-title">My bookshelf</h2>
  <p>
    I try to start a new book on every flight. These are four I keep thinking
    about.
  </p>
  <ul>
    {#each books as book (book.isbn)}
      <li>
        <a
          href={'https://openlibrary.org/isbn/' + book.isbn}
          target="_blank"
          rel="noreferrer"
          aria-label={book.title + ' by ' + book.author + ' on Open Library'}
        >
          <img
            src={book.cover}
            alt={book.title + ' by ' + book.author}
            loading="lazy"
          />
        </a>
      </li>
    {/each}
  </ul>
</section>

<style>
  h2 {
    margin-bottom: 1rem;
  }
  p {
    max-width: 65ch;
    font-size: clamp(1rem, 1.5vw, 1.09rem);
    color: #42474f;
    letter-spacing: -0.013em;
  }
  ul {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: clamp(1.5rem, 4.3vw, 3.8rem);
    margin: clamp(1.9rem, 3.6vw, 3rem) auto 0;
    justify-items: center;
  }
  li {
    display: flex;
    justify-content: center;
  }
  a {
    position: relative;
    display: block;
    box-shadow:
      1px 2px 3px #18223512,
      2px 8px 16px -7px #15213c35;
  }
  img {
    height: clamp(9rem, 23vw, 18.6rem);
    width: auto;
    max-width: 100%;
    border-radius: 1px 3px 3px 1px;
  }
  a::before {
    content: '';
    position: absolute;
    inset: 0;
    box-shadow: inset 2px 0 3px #1a243525;
    background: linear-gradient(
      90deg,
      transparent 1%,
      #ffffff38 2.2%,
      #16142121 3%,
      transparent 5%
    );
    pointer-events: none;
  }
  @media (hover: hover) and (prefers-reduced-motion: no-preference) {
    a {
      transition: transform 0.24s;
      transform-origin: bottom left;
    }
    a:hover {
      transform: translateY(-0.32rem) rotate(-1.5deg);
    }
  }
  @media (max-width: 40rem) {
    ul {
      grid-template-columns: 1fr 1fr;
      max-width: 26rem;
      gap: 1.85rem 1rem;
    }
    img {
      height: min(57vw, 16.4rem);
    }
  }
</style>
