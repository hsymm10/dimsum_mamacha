<script>
  import { reveal } from './scroll.js';
  import {
    WHATSAPP_NUMBER,
    WHATSAPP_DISPLAY,
    INSTAGRAM_HANDLE,
    INSTAGRAM_URL,
    TIKTOK_HANDLE,
    TIKTOK_URL,
    MAPS_URL
  } from './data.js';
</script>

<footer class="site-footer" use:reveal={{ y: 28, duration: 750 }}>
  <div class="container footer-grid">
    <div class="footer-col">
      <h4>Menu Favorit</h4>
      <ul>
        <li><a href="#menu">Dimsum Ori (3 / 5 pcs)</a></li>
        <li><a href="#menu">Dimsum Frozen (10 pcs)</a></li>
        <li><a href="#menu">Dimsum Mentai Torch</a></li>
        <li><a href="#menu">Dimsum Mentai Love &amp; Party</a></li>
        <li><a href="#menu">Dimsum Cake 20 &amp; 25 pcs</a></li>
      </ul>
    </div>

    <div class="footer-col">
      <h4>Informasi</h4>
      <ul>
        <li><a href="#top">Tentang Dimsum Mamacha</a></li>
        <li><a href="#catering">Paket Hampers &amp; Cake</a></li>
        <li><a href="#testimoni">Ulasan Pelanggan</a></li>
        <li>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
            Lokasi Outlet (Google Maps)
          </a>
        </li>
      </ul>
    </div>

    <div class="footer-col">
      <h4>WhatsApp &amp; Sosmed</h4>
      <ul>
        <li>
          <a href="https://wa.me/{WHATSAPP_NUMBER}" target="_blank" rel="noopener noreferrer">
            WhatsApp: {WHATSAPP_DISPLAY}
          </a>
        </li>
        <li>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
            Instagram: {INSTAGRAM_HANDLE}
          </a>
        </li>
        <li>
          <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer">
            TikTok: {TIKTOK_HANDLE}
          </a>
        </li>
        <li><a href="#catering">Order Partai &amp; Acara</a></li>
      </ul>
    </div>

    <div class="footer-col">
      <h4>Jam Layanan</h4>
      <ul>
        <li>Dimsum Mamacha Home Made</li>
        <li>Senin – Minggu: 10.00 – 22.00</li>
        <li>Pesan Antar &amp; Take Away</li>
      </ul>
    </div>
  </div>

  <div class="container footer-bottom">
    <p>&copy; {new Date().getFullYear()} Dimsum Mamacha Home Made. Dibuat segar setiap hari.</p>
  </div>
</footer>

<style>
  .site-footer {
    border-top: 1px solid var(--border-subtle);
    padding: 64px 0 36px;
  }

  .footer-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 36px;
    margin-bottom: 48px;
  }

  .footer-col h4 {
    font-size: 0.94rem;
    font-weight: 700;
    color: var(--text-primary);
    margin-bottom: 16px;
  }

  .footer-col ul {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .footer-col li {
    font-size: 0.87rem;
    color: var(--text-secondary);
  }

  .footer-col a {
    transition: color 0.2s ease;
  }

  .footer-col a:hover {
    color: var(--accent);
  }

  .footer-bottom {
    padding-top: 24px;
    border-top: 1px solid var(--border-subtle);
    text-align: center;
    font-size: 0.82rem;
    color: var(--text-muted);
  }

  @media (max-width: 780px) {
    .footer-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 480px) {
    .site-footer {
      padding: 48px 0 28px;
    }

    .footer-grid {
      grid-template-columns: 1fr;
      gap: 28px;
      text-align: center;
      margin-bottom: 36px;
    }
  }
</style>
