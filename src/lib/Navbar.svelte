<script>
  export let cartCount = 0;
  export let onOpenCart = () => {};
</script>

<header class="navbar">
  <div class="container nav-inner">
    <a href="#top" class="brand" aria-label="Dimsum Mamacha Beranda">
      <span class="brand-mark">
        <img src="/images/dimsumhd/logo.webp" alt="Logo Dimsum Mamacha" class="brand-logo" />
      </span>
      <span class="brand-text">
        <span class="brand-name">Dimsum Mamacha</span>
        <span class="brand-sub">HOME MADE</span>
      </span>
    </a>

    <nav class="nav-links" aria-label="Navigasi utama">
      <a href="#menu">Menu</a>
      <a href="#testimoni">Testimoni</a>
      <a href="#catering">Catering &amp; Lokasi</a>
    </nav>

    <button type="button" class="cart-btn" on:click={onOpenCart} aria-label="Buka keranjang pesanan">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
      <span>Pesanan</span>
      {#if cartCount > 0}
        <span class="cart-badge">{cartCount}</span>
      {/if}
    </button>
  </div>
</header>

<style>
  .navbar {
    position: sticky;
    top: 0;
    z-index: 40;
    background: rgba(242, 229, 208, 0.9);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--border-subtle);
  }

  .nav-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 76px;
  }

  .brand {
    display: inline-flex;
    align-items: center;
    gap: 10px;
  }

  .brand-mark {
    width: 44px;
    height: 44px;
    display: grid;
    place-items: center;
    background: transparent;
  }

  .brand-logo {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  .brand-text {
    display: flex;
    flex-direction: column;
    line-height: 1.05;
  }

  .brand-name {
    font-family: var(--font-serif);
    font-size: 1.25rem;
    font-weight: 700;
    letter-spacing: -0.02em;
  }

  .brand-sub {
    font-size: 0.6rem;
    font-weight: 700;
    letter-spacing: 0.16em;
    color: var(--accent-maroon);
  }

  .nav-links {
    display: flex;
    align-items: center;
    gap: 32px;
  }

  .nav-links a {
    font-size: 0.92rem;
    font-weight: 500;
    color: var(--text-secondary);
    transition: color 0.2s ease;
  }

  .nav-links a:hover {
    color: var(--accent);
  }

  .cart-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 9px 18px;
    border-radius: 999px;
    border: 1px solid var(--border-subtle);
    background: var(--bg-surface);
    color: var(--text-primary);
    font-size: 0.88rem;
    font-weight: 600;
    cursor: pointer;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.04);
    transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
  }

  .cart-btn:hover {
    transform: translateY(-1px);
    border-color: rgba(242, 84, 45, 0.35);
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);
  }

  .cart-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 20px;
    height: 20px;
    padding: 0 6px;
    border-radius: 999px;
    background: var(--accent);
    color: #fff;
    font-size: 0.72rem;
    font-weight: 700;
  }

  @media (max-width: 680px) {
    .nav-links {
      display: none;
    }
  }

  @media (max-width: 480px) {
    .nav-inner {
      height: 66px;
    }

    .brand-mark {
      width: 38px;
      height: 38px;
    }

    .brand-name {
      font-size: 1.08rem;
    }

    .cart-btn {
      padding: 8px 14px;
      font-size: 0.82rem;
    }
  }
</style>
