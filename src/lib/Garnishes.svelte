<script>
  import { parallax } from './scroll.js';

  export let variant = 'chili';
  export let className = '';
  export let speed = 0.22;
  export let rotate = 14;
  export let baseRotate = 0;
</script>

{#if variant === 'chili'}
  <svg
    use:parallax={{ speed, rotate, baseRotate }}
    class="garnish {className}"
    viewBox="0 0 80 80"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M58 14C56 10 52 8 49 10C48 11 50 14 51 16C44 24 34 38 18 52C13 56 10 61 12 64C15 67 24 62 33 54C46 42 54 27 57 18C59 17 60 15 58 14Z"
      fill="#D9381E"
    />
    <path
      d="M54 14C56 11 60 7 65 6"
      stroke="#4E7A38"
      stroke-width="3"
      stroke-linecap="round"
    />
    <ellipse cx="32" cy="46" rx="10" ry="2.2" transform="rotate(-42 32 46)" fill="#F06A50" opacity="0.45" />
  </svg>
{:else if variant === 'star-anise'}
  <svg
    use:parallax={{ speed, rotate, baseRotate }}
    class="garnish {className}"
    viewBox="0 0 80 80"
    fill="none"
    aria-hidden="true"
  >
    <g transform="translate(40 40)">
      {#each [0, 45, 90, 135, 180, 225, 270, 315] as angle}
        <g transform="rotate({angle})">
          <path d="M0 -4 C5 -14, 7 -24, 0 -30 C-7 -24, -5 -14, 0 -4 Z" fill="#6E3B1E" />
          <ellipse cx="0" cy="-18" rx="2.2" ry="5" fill="#4A2511" />
        </g>
      {/each}
      <circle cx="0" cy="0" r="5" fill="#4A2511" />
    </g>
  </svg>
{:else if variant === 'leaf'}
  <svg
    use:parallax={{ speed, rotate, baseRotate }}
    class="garnish {className}"
    viewBox="0 0 70 70"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M14 54C16 32 30 16 56 12C54 38 38 52 14 54Z"
      fill="#4D8B31"
    />
    <path
      d="M14 54C26 42 38 29 53 15"
      stroke="#74B452"
      stroke-width="2"
      stroke-linecap="round"
    />
    <path d="M27 41L24 31M36 32L34 22M30 38L41 38" stroke="#74B452" stroke-width="1.5" stroke-linecap="round" />
  </svg>
{:else if variant === 'tomato'}
  <svg
    use:parallax={{ speed, rotate, baseRotate }}
    class="garnish {className}"
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
  >
    <circle cx="32" cy="34" r="20" fill="#E3422B" />
    <ellipse cx="25" cy="26" rx="6" ry="3.5" transform="rotate(-30 25 26)" fill="#F77B68" opacity="0.55" />
    <path d="M32 14L27 9M32 14L38 10M32 14L32 7M32 14L25 16M32 14L39 16" stroke="#477A32" stroke-width="2.6" stroke-linecap="round" />
  </svg>
{:else if variant === 'garlic'}
  <svg
    use:parallax={{ speed, rotate, baseRotate }}
    class="garnish {className}"
    viewBox="0 0 72 72"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M36 14C34 22 20 26 18 42C16 54 25 60 36 60C47 60 56 54 54 42C52 26 38 22 36 14Z"
      fill="#EFECE6"
      stroke="#DCD6CA"
      stroke-width="1.5"
    />
    <path d="M36 16C33 28 28 42 29 58" stroke="#D8D0C3" stroke-width="1.4" />
    <path d="M36 16C39 28 44 42 43 58" stroke="#D8D0C3" stroke-width="1.4" />
  </svg>
{/if}

<style>
  .garnish {
    position: absolute;
    pointer-events: none;
    user-select: none;
    filter: drop-shadow(0 8px 14px rgba(0, 0, 0, 0.12));
    z-index: 1;
  }
</style>
