<script>
  import { TESTIMONIALS } from './data.js';
  import Garnishes from './Garnishes.svelte';
  import { reveal, parallax } from './scroll.js';

  let activeIndex = 0;
  $: current = TESTIMONIALS[activeIndex];
</script>

<section id="testimoni" class="testimonial-section">
  <Garnishes variant="star-anise" className="testi-anise" speed={0.28} rotate={24} />
  <Garnishes variant="tomato" className="testi-tomato" speed={0.22} rotate={-15} />
  <Garnishes variant="leaf" className="testi-leaf" speed={0.3} rotate={18} baseRotate={25} />

  <div class="container testi-grid">
    <div class="testi-visual" use:reveal={{ x: -64, y: 20, scale: 0.9, rotate: -12, duration: 950 }}>
      <div class="bowl-wrap" use:parallax={{ speed: 0.1, rotate: -7 }}>
        <img
          src="/images/dimsumhd/Dimsum mentai Love isi 9pcs-58rb.webp"
          alt="Dimsum Mentai Love spesial Dimsum Mamacha"
        />
      </div>
    </div>

    <div class="testi-content" use:reveal={{ x: 36, y: 24, delay: 120, duration: 900 }}>
      <h2>Kata Mereka Tentang Kami</h2>
      <p class="testi-sub">Kepuasan rasa dalam setiap gigitan.</p>

      {#key current.id}
        <blockquote class="quote-box animate-fade-up">
          <span class="quote-mark open" aria-hidden="true">“</span>
          <p>{current.quote}</p>
          <span class="quote-mark close" aria-hidden="true">”</span>
        </blockquote>

        <div class="author-meta animate-fade-up">
          <strong>{current.name}</strong>
          <span>{current.role}</span>
        </div>
      {/key}

      <div class="avatar-row" role="tablist" aria-label="Pilih testimoni pelanggan">
        {#each TESTIMONIALS as item, i}
          <button
            type="button"
            role="tab"
            aria-selected={activeIndex === i}
            aria-label="Testimoni dari {item.name}"
            class="avatar-btn"
            class:active={activeIndex === i}
            style="--av-bg: {item.avatarBg}"
            on:click={() => (activeIndex = i)}
          >
            {item.initials}
          </button>
        {/each}
      </div>
    </div>
  </div>
</section>

<style>
  .testimonial-section {
    position: relative;
    padding: 88px 0 96px;
    overflow: hidden;
  }

  .testi-grid {
    display: grid;
    grid-template-columns: 1fr 1.05fr;
    align-items: center;
    gap: 56px;
    position: relative;
    z-index: 2;
  }

  .testi-visual {
    display: flex;
    justify-content: center;
  }

  .bowl-wrap {
    width: min(100%, 460px);
    aspect-ratio: 1 / 1;
    border-radius: 50%;
    border: 6px solid var(--bg-surface);
    overflow: hidden;
    box-shadow: var(--shadow-plate);
    background: var(--bg-surface);
  }

  .bowl-wrap img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 55% 86%;
  }

  .testi-content h2 {
    font-family: var(--font-serif);
    font-size: clamp(1.9rem, 3.3vw, 2.55rem);
    font-weight: 700;
    color: var(--text-primary);
    margin-bottom: 8px;
  }

  .testi-sub {
    font-size: 0.94rem;
    color: var(--text-secondary);
    margin-bottom: 32px;
  }

  .quote-box {
    position: relative;
    padding: 6px 28px;
    margin-bottom: 20px;
  }

  .quote-box p {
    font-size: 0.98rem;
    line-height: 1.8;
    color: var(--text-secondary);
  }

  .quote-mark {
    position: absolute;
    font-family: var(--font-serif);
    font-size: 3rem;
    line-height: 1;
    color: #c8c4bc;
  }

  .quote-mark.open {
    top: -10px;
    left: 0;
  }

  .quote-mark.close {
    bottom: -24px;
    right: 6px;
  }

  .author-meta {
    padding-left: 28px;
    margin-bottom: 28px;
    display: flex;
    flex-direction: column;
  }

  .author-meta strong {
    font-size: 0.96rem;
    color: var(--text-primary);
  }

  .author-meta span {
    font-size: 0.82rem;
    color: var(--text-muted);
  }

  .avatar-row {
    padding-left: 28px;
    display: flex;
    align-items: center;
    gap: 14px;
  }

  .avatar-btn {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    border: 2.5px solid transparent;
    background: var(--av-bg);
    color: #fff;
    font-size: 0.85rem;
    font-weight: 700;
    cursor: pointer;
    opacity: 0.55;
    transform: scale(0.92);
    transition: opacity 0.2s ease, transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
  }

  .avatar-btn:hover {
    opacity: 0.88;
  }

  .avatar-btn.active {
    opacity: 1;
    transform: scale(1.06);
    border-color: #ffffff;
    box-shadow: 0 0 0 2.5px var(--accent), 0 8px 18px rgba(0, 0, 0, 0.14);
  }

  :global(.testi-anise) {
    width: 66px;
    top: 32px;
    right: 6%;
  }

  :global(.testi-tomato) {
    width: 50px;
    bottom: 28px;
    left: 4%;
  }

  :global(.testi-leaf) {
    width: 54px;
    bottom: 22px;
    right: 8%;
    transform: rotate(25deg);
  }

  @media (max-width: 1024px) {
    .testimonial-section {
      padding: 72px 0 80px;
    }

    .testi-grid {
      gap: 36px;
    }

    .bowl-wrap {
      width: min(100%, 380px);
    }
  }

  @media (max-width: 820px) {
    .testi-grid {
      grid-template-columns: 1fr;
      gap: 36px;
    }

    .bowl-wrap {
      width: min(82vw, 340px);
    }

    .testi-content {
      text-align: center;
    }

    .quote-box {
      padding: 6px 20px;
    }

    .author-meta,
    .avatar-row {
      padding-left: 0;
      justify-content: center;
    }

    :global(.testi-anise),
    :global(.testi-tomato),
    :global(.testi-leaf) {
      width: 40px;
      opacity: 0.7;
    }
  }
</style>
