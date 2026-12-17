<script>
  import Garnishes from './Garnishes.svelte';
  import {
    WHATSAPP_NUMBER,
    INSTAGRAM_HANDLE,
    INSTAGRAM_URL,
    TIKTOK_HANDLE,
    TIKTOK_URL,
    MAPS_URL
  } from './data.js';
  import { reveal } from './scroll.js';

  let waInput = '';
  let submitted = false;
  let lastQuery = '';

  function handleCateringSubmit() {
    const trimmed = waInput.trim();
    if (!trimmed) return;
    lastQuery = trimmed;
    submitted = true;
    const msg = encodeURIComponent(
      `Halo Dimsum Mamacha, saya ingin tanya paket Dimsum Cake / Hampers / Acara: ${trimmed}`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank', 'noopener');
    waInput = '';
  }
</script>

<section id="catering" class="catering-section">
  <Garnishes variant="chili" className="cat-chili" speed={0.3} rotate={20} baseRotate={22} />
  <Garnishes variant="star-anise" className="cat-anise" speed={0.24} rotate={-26} />
  <Garnishes variant="leaf" className="cat-leaf" speed={0.32} rotate={18} baseRotate={-18} />
  <Garnishes variant="garlic" className="cat-garlic" speed={0.2} rotate={-14} />

  <div class="container cat-inner">
    <!-- Pilihan 3: Catering & Hampers -->
    <div class="catering-block" use:reveal={{ y: 36, scale: 0.96, duration: 850 }}>
      <span class="eyebrow">Hampers &amp; Acara Spesial</span>
      <h2>Butuh Paket Dimsum untuk Acara &amp; Hampers?</h2>
      <p>
        Siap melayani pesanan rapat kantor, arisan, ulang tahun, hingga bingkisan eksklusif — dikemas rapi dan hangat.
      </p>

      <form class="pill-form" on:submit|preventDefault={handleCateringSubmit}>
        <input
          type="text"
          bind:value={waInput}
          placeholder="No. WhatsApp atau jumlah porsi (cth: 50 pcs)"
          aria-label="Nomor WhatsApp atau jumlah porsi"
          required
        />
        <button type="submit">Tanya Paket</button>
      </form>

      {#if submitted}
        <p class="success-msg animate-fade-up">
          Permintaan paket ({lastQuery}) telah dicatat! Tim kami akan menghubungi Anda via WhatsApp dalam beberapa menit.
        </p>
      {/if}
    </div>

    <!-- Pilihan 4: Lokasi Outlet & Google Maps -->
    <div id="lokasi" class="location-card" use:reveal={{ y: 32, delay: 120, duration: 850 }}>
      <div class="location-info">
        <span class="loc-badge">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          Outlet Utama
        </span>
        <h3>Kunjungi Outlet Dimsum Mamacha</h3>
        <p class="loc-address">
          Jakarta Timur &bull; Buka Setiap Hari 10.00 – 22.00 WIB
        </p>
        <div class="loc-contacts">
          <a
            href="https://wa.me/{WHATSAPP_NUMBER}"
            target="_blank"
            rel="noopener noreferrer"
            class="contact-chip"
          >
            WhatsApp: +62 812-9536-3434
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            class="contact-chip"
          >
            IG: {INSTAGRAM_HANDLE}
          </a>
          <a
            href={TIKTOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            class="contact-chip"
          >
            TikTok: {TIKTOK_HANDLE}
          </a>
        </div>
      </div>

      <a
        class="maps-btn"
        href={MAPS_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        Buka Maps
      </a>
    </div>
  </div>
</section>

<style>
  .catering-section {
    position: relative;
    padding: 88px 0 96px;
    overflow: hidden;
  }

  .cat-inner {
    position: relative;
    z-index: 2;
    max-width: 760px;
    display: flex;
    flex-direction: column;
    gap: 44px;
  }

  .catering-block {
    text-align: center;
  }

  .eyebrow {
    display: inline-block;
    font-size: 0.76rem;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 10px;
  }

  .catering-block h2 {
    font-family: var(--font-serif);
    font-size: clamp(1.85rem, 3.2vw, 2.45rem);
    font-weight: 700;
    color: var(--text-primary);
    margin-bottom: 10px;
    line-height: 1.2;
  }

  .catering-block > p {
    font-size: 0.95rem;
    color: var(--text-secondary);
    max-width: 560px;
    margin: 0 auto 30px;
  }

  .pill-form {
    display: flex;
    align-items: center;
    background: var(--bg-surface);
    padding: 7px 7px 7px 24px;
    border-radius: 999px;
    box-shadow: var(--shadow-pill);
    border: 1px solid rgba(27, 27, 27, 0.05);
    max-width: 540px;
    margin: 0 auto;
  }

  .pill-form input {
    flex: 1;
    min-width: 0;
    border: none;
    outline: none;
    background: transparent;
    font-size: 0.92rem;
    color: var(--text-primary);
  }

  .pill-form input::placeholder {
    color: var(--text-muted);
  }

  .pill-form button {
    padding: 13px 26px;
    border: none;
    border-radius: 999px;
    background: var(--accent);
    color: #fff;
    font-size: 0.9rem;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
    box-shadow: 0 8px 18px -4px rgba(242, 84, 45, 0.42);
    transition: background-color 0.2s ease, transform 0.15s ease;
  }

  .pill-form button:hover {
    background: var(--accent-hover);
    transform: translateY(-1px);
  }

  .success-msg {
    margin-top: 16px;
    font-size: 0.88rem;
    font-weight: 600;
    color: #2f7a3e;
  }

  .location-card {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    background: var(--bg-surface);
    padding: 26px 32px;
    border-radius: 28px;
    box-shadow: var(--shadow-pill);
    border: 1px solid rgba(27, 27, 27, 0.05);
  }

  .loc-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 0.76rem;
    font-weight: 700;
    color: var(--accent);
    margin-bottom: 6px;
  }

  .location-info h3 {
    font-family: var(--font-serif);
    font-size: 1.32rem;
    font-weight: 700;
    color: var(--text-primary);
    margin-bottom: 4px;
  }

  .loc-address {
    font-size: 0.88rem;
    color: var(--text-secondary);
  }

  .loc-contacts {
    margin-top: 12px;
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .contact-chip {
    display: inline-flex;
    align-items: center;
    padding: 5px 12px;
    border-radius: 999px;
    background: var(--bg-page);
    border: 1px solid var(--border-subtle);
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--accent-maroon);
    transition: background-color 0.2s ease, color 0.2s ease;
  }

  .contact-chip:hover {
    background: var(--accent-soft);
    color: var(--accent);
  }

  .maps-btn {
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 13px 28px;
    border-radius: 999px;
    background: var(--accent);
    color: #fff;
    font-size: 0.9rem;
    font-weight: 600;
    box-shadow: 0 8px 18px -4px rgba(242, 84, 45, 0.42);
    transition: background-color 0.2s ease, transform 0.15s ease;
  }

  .maps-btn:hover {
    background: var(--accent-hover);
    transform: translateY(-1px);
  }

  :global(.cat-chili) {
    width: 54px;
    top: 34px;
    left: 12%;
    transform: rotate(22deg);
  }

  :global(.cat-anise) {
    width: 56px;
    bottom: 28px;
    left: 18%;
  }

  :global(.cat-leaf) {
    width: 54px;
    top: 28px;
    right: 12%;
    transform: rotate(-18deg);
  }

  :global(.cat-garlic) {
    width: 58px;
    bottom: 28px;
    right: 16%;
  }

  @media (max-width: 680px) {
    .catering-section {
      padding: 56px 0 64px;
    }

    .cat-inner {
      gap: 32px;
    }

    .pill-form {
      flex-direction: column;
      align-items: stretch;
      gap: 10px;
      padding: 10px;
      border-radius: 22px;
    }

    .pill-form input {
      padding: 10px 12px;
      font-size: 0.88rem;
      text-align: center;
    }

    .pill-form button {
      width: 100%;
      padding: 12px 18px;
      font-size: 0.88rem;
    }

    .location-card {
      flex-direction: column;
      text-align: center;
      padding: 24px 20px;
      border-radius: 22px;
      gap: 18px;
    }

    .loc-badge {
      justify-content: center;
    }

    .loc-contacts {
      justify-content: center;
    }

    .maps-btn {
      width: 100%;
    }

    :global(.cat-chili),
    :global(.cat-leaf) {
      width: 34px;
      opacity: 0.55;
    }

    :global(.cat-anise),
    :global(.cat-garlic) {
      display: none;
    }
  }
</style>
