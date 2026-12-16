<script>
  import Garnishes from './Garnishes.svelte';
  import { reveal } from './scroll.js';

  let email = '';
  let submitted = false;

  function handleSubmit() {
    if (!email.trim()) return;
    submitted = true;
    email = '';
  }
</script>

<section id="promo" class="newsletter-section">
  <Garnishes variant="chili" className="news-chili" speed={0.3} rotate={20} baseRotate={22} />
  <Garnishes variant="star-anise" className="news-anise" speed={0.24} rotate={-26} />
  <Garnishes variant="leaf" className="news-leaf" speed={0.32} rotate={18} baseRotate={-18} />
  <Garnishes variant="garlic" className="news-garlic" speed={0.2} rotate={-14} />

  <div class="container news-inner" use:reveal={{ y: 38, scale: 0.96, duration: 850 }}>
    <h2>Promo &amp; resep hangat ke inbox Anda</h2>
    <p>Dapatkan info menu baru, voucher diskon mingguan, dan tips menikmati dimsum di rumah!</p>

    <form class="subscribe-form" on:submit|preventDefault={handleSubmit}>
      <input
        type="email"
        bind:value={email}
        placeholder="Masukkan alamat email Anda"
        aria-label="Alamat email"
        required
      />
      <button type="submit">Langganan</button>
    </form>

    {#if submitted}
      <p class="success-msg animate-fade-up">
        Terima kasih! Voucher diskon 15% untuk pesanan pertama sudah kami kirim ke email Anda.
      </p>
    {/if}
  </div>
</section>

<style>
  .newsletter-section {
    position: relative;
    padding: 96px 0 104px;
    overflow: hidden;
  }

  .news-inner {
    position: relative;
    z-index: 2;
    text-align: center;
    max-width: 620px;
  }

  .news-inner h2 {
    font-family: var(--font-serif);
    font-size: clamp(1.85rem, 3.2vw, 2.45rem);
    font-weight: 700;
    color: var(--text-primary);
    margin-bottom: 10px;
  }

  .news-inner > p {
    font-size: 0.94rem;
    color: var(--text-secondary);
    margin-bottom: 34px;
  }

  .subscribe-form {
    display: flex;
    align-items: center;
    background: var(--bg-surface);
    padding: 7px 7px 7px 24px;
    border-radius: 999px;
    box-shadow: var(--shadow-pill);
    border: 1px solid rgba(27, 27, 27, 0.05);
    max-width: 500px;
    margin: 0 auto;
  }

  .subscribe-form input {
    flex: 1;
    min-width: 0;
    border: none;
    outline: none;
    background: transparent;
    font-size: 0.94rem;
    color: var(--text-primary);
  }

  .subscribe-form input::placeholder {
    color: var(--text-muted);
  }

  .subscribe-form button {
    padding: 13px 28px;
    border: none;
    border-radius: 999px;
    background: var(--accent);
    color: #fff;
    font-size: 0.9rem;
    font-weight: 600;
    cursor: pointer;
    box-shadow: 0 8px 18px -4px rgba(242, 84, 45, 0.42);
    transition: background-color 0.2s ease, transform 0.15s ease;
  }

  .subscribe-form button:hover {
    background: var(--accent-hover);
    transform: translateY(-1px);
  }

  .success-msg {
    margin-top: 18px;
    font-size: 0.88rem;
    font-weight: 600;
    color: #2f7a3e;
  }

  :global(.news-chili) {
    width: 54px;
    top: 38px;
    left: 16%;
    transform: rotate(22deg);
  }

  :global(.news-anise) {
    width: 56px;
    bottom: 34px;
    left: 26%;
  }

  :global(.news-leaf) {
    width: 54px;
    top: 32px;
    right: 16%;
    transform: rotate(-18deg);
  }

  :global(.news-garlic) {
    width: 58px;
    bottom: 34px;
    right: 22%;
  }

  @media (max-width: 600px) {
    .newsletter-section {
      padding: 68px 0 76px;
    }

    .subscribe-form {
      padding: 6px 6px 6px 16px;
    }

    .subscribe-form input {
      font-size: 0.86rem;
    }

    .subscribe-form button {
      padding: 11px 18px;
      font-size: 0.84rem;
    }

    :global(.news-chili),
    :global(.news-anise),
    :global(.news-leaf),
    :global(.news-garlic) {
      width: 36px;
      opacity: 0.55;
    }

    :global(.news-chili) {
      top: 16px;
      left: 6%;
    }

    :global(.news-leaf) {
      top: 16px;
      right: 6%;
    }

    :global(.news-anise) {
      bottom: 14px;
      left: 8%;
    }

    :global(.news-garlic) {
      bottom: 14px;
      right: 8%;
    }
  }
</style>
