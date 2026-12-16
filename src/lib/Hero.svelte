<script>
  import Garnishes from './Garnishes.svelte';
  import { parallax } from './scroll.js';
</script>

<section id="top" class="hero">
  <Garnishes variant="chili" className="hero-chili" speed={0.28} rotate={18} baseRotate={-18} />
  <Garnishes variant="tomato" className="hero-tomato" speed={0.18} rotate={-12} />
  <Garnishes variant="leaf" className="hero-leaf" speed={0.34} rotate={22} />

  <div class="container hero-grid">
    <div class="hero-copy animate-fade-up">
      <h1>
        Cicipi Kelezatan.<br />
        Mari Bergabung.
      </h1>
      <p class="hero-lead">Hidup terasa jauh lebih nikmat.</p>
      <p class="hero-desc">
        Dimsum Mamacha Home Made dibuat segar setiap hari dengan daging pilihan yang padat, saus mentai torch yang creamy, serta paket dimsum cake spesial untuk momen terbaik Anda.
      </p>
      <div class="hero-actions">
        <a href="#menu" class="btn-primary">Jelajahi Menu</a>
        <span class="hero-note">100% Halal &bull; Dibuat Segar Setiap Hari</span>
      </div>
    </div>

    <div class="hero-visual animate-fade-up" style="animation-delay: 120ms;">
      <div class="hero-plate-wrap" use:parallax={{ speed: 0.14, rotate: 6 }}>
        <img
          src="/images/dimsumhd/Dimsum Mentai 5pcs-22rb.webp"
          alt="Dimsum Mentai Home Made Dimsum Mamacha"
          class="hero-plate-img"
        />
      </div>
    </div>
  </div>
</section>

<style>
  .hero {
    position: relative;
    padding: 56px 0 88px;
    overflow: hidden;
  }

  .hero-grid {
    display: grid;
    grid-template-columns: 1.02fr 1.15fr;
    align-items: center;
    gap: 40px;
    position: relative;
    z-index: 2;
  }

  .hero-copy h1 {
    font-family: var(--font-serif);
    font-size: clamp(2.5rem, 4.8vw, 3.85rem);
    font-weight: 700;
    line-height: 1.12;
    letter-spacing: -0.02em;
    color: var(--text-primary);
    margin-bottom: 18px;
  }

  .hero-lead {
    font-size: clamp(1.15rem, 1.8vw, 1.4rem);
    font-weight: 500;
    color: var(--text-primary);
    margin-bottom: 12px;
  }

  .hero-desc {
    font-size: 0.96rem;
    color: var(--text-secondary);
    max-width: 440px;
    margin-bottom: 32px;
    line-height: 1.75;
  }

  .hero-actions {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 20px;
  }

  .btn-primary {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 15px 34px;
    border-radius: 999px;
    background: var(--accent);
    color: #ffffff;
    font-size: 0.95rem;
    font-weight: 600;
    box-shadow: var(--shadow-btn);
    transition: transform 0.22s ease, background-color 0.22s ease, box-shadow 0.22s ease;
  }

  .btn-primary:hover {
    background: var(--accent-hover);
    transform: translateY(-2px);
    box-shadow: 0 14px 28px -4px rgba(242, 84, 45, 0.48);
  }

  .hero-note {
    font-size: 0.82rem;
    font-weight: 500;
    color: var(--text-muted);
  }

  .hero-visual {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .hero-plate-wrap {
    position: relative;
    width: min(100%, 560px);
    aspect-ratio: 1 / 1;
    border-radius: 50%;
    border: 6px solid var(--bg-surface);
    overflow: hidden;
    box-shadow: var(--shadow-plate);
    background: var(--bg-surface);
  }

  .hero-plate-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.03);
    transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .hero-plate-wrap:hover .hero-plate-img {
    transform: scale(1.06);
  }

  :global(.hero-chili) {
    width: 58px;
    top: 28px;
    left: 4%;
    transform: rotate(-18deg);
  }

  :global(.hero-tomato) {
    width: 56px;
    top: 24px;
    right: 3%;
  }

  :global(.hero-leaf) {
    width: 48px;
    bottom: 24px;
    left: 42%;
    opacity: 0.85;
  }

  @media (max-width: 1024px) {
    .hero {
      padding: 44px 0 72px;
    }

    .hero-grid {
      gap: 28px;
    }

    .hero-plate-wrap {
      width: min(100%, 430px);
    }
  }

  @media (max-width: 820px) {
    .hero {
      padding: 32px 0 60px;
    }

    .hero-grid {
      grid-template-columns: 1fr;
      text-align: center;
      gap: 40px;
    }

    .hero-desc {
      margin-left: auto;
      margin-right: auto;
    }

    .hero-actions {
      justify-content: center;
    }

    .hero-plate-wrap {
      width: min(84vw, 390px);
    }
  }

  @media (max-width: 480px) {
    .hero {
      padding: 24px 0 48px;
    }

    .hero-plate-wrap {
      width: min(86vw, 310px);
    }

    :global(.hero-chili),
    :global(.hero-tomato),
    :global(.hero-leaf) {
      width: 38px;
      opacity: 0.72;
    }
  }
</style>
