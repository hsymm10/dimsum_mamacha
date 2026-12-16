<script>
  import { formatRupiah, WHATSAPP_NUMBER, WHATSAPP_DISPLAY } from './data.js';

  export let open = false;
  export let cart = {};
  export let onClose = () => {};
  export let onUpdateQty = (id, delta) => {};
  export let onClear = () => {};

  const EXTRAS = [
    { id: 'ekstra-keju', label: '+ Ekstra Keju', price: 2000 },
    { id: 'ekstra-chili', label: '+ Chili Oil', price: 2000 },
    { id: 'ekstra-mentai', label: '+ Saus Mentai', price: 3000 }
  ];

  let selectedExtras = {};
  let customerName = '';
  let orderNote = '';
  let orderPlaced = false;

  $: items = Object.values(cart);
  $: itemsSubtotal = items.reduce((sum, entry) => sum + entry.item.price * entry.qty, 0);
  $: chosenExtras = EXTRAS.filter((ex) => selectedExtras[ex.id]);
  $: extrasTotal = chosenExtras.reduce((sum, ex) => sum + ex.price, 0);
  $: total = itemsSubtotal + extrasTotal;

  function toggleExtra(id) {
    selectedExtras = {
      ...selectedExtras,
      [id]: !selectedExtras[id]
    };
  }

  function submitOrder() {
    if (!items.length) return;
    const lines = items.map(
      ({ item, qty }) => `- ${item.name} x${qty} (${formatRupiah(item.price * qty)})`
    );
    const extraLines = chosenExtras.map(
      (ex) => `- ${ex.label} (${formatRupiah(ex.price)})`
    );
    const text = [
      `Halo Dimsum Mamacha! Saya ingin pesan:`,
      ...lines,
      ...(extraLines.length ? ['Ekstra:', ...extraLines] : []),
      `Total: ${formatRupiah(total)}`,
      `Nama: ${customerName}`,
      orderNote ? `Catatan: ${orderNote}` : ''
    ]
      .filter(Boolean)
      .join('\n');

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener'
    );

    orderPlaced = true;
    selectedExtras = {};
    onClear();
    setTimeout(() => {
      orderPlaced = false;
      customerName = '';
      orderNote = '';
      onClose();
    }, 2600);
  }
</script>

{#if open}
  <div class="drawer-backdrop" on:click={onClose} role="presentation"></div>

  <aside class="drawer" aria-label="Keranjang pesanan">
    <div class="drawer-header">
      <h3>Pesanan Anda</h3>
      <button type="button" class="close-btn" on:click={onClose} aria-label="Tutup keranjang">
        &times;
      </button>
    </div>

    <div class="drawer-body" data-lenis-prevent>
      {#if orderPlaced}
        <div class="order-success">
          <div class="check-circle">&#10003;</div>
          <h4>Pesanan Diterima!</h4>
          <p>Dapur kami segera mengukus dimsum hangat untuk Anda.</p>
        </div>
      {:else if items.length === 0}
        <div class="empty-cart">
          <p>Keranjang masih kosong.</p>
          <a href="#menu" class="browse-link" on:click={onClose}>Pilih Dimsum Favorit</a>
          <div class="empty-extras-hint">
            <span>Bisa tambah ekstra di pesanan:</span>
            <div class="hint-pills">
              {#each EXTRAS as ex}
                <span class="hint-pill">{ex.label} ({formatRupiah(ex.price)})</span>
              {/each}
            </div>
          </div>
          <a
            href="https://wa.me/{WHATSAPP_NUMBER}"
            target="_blank"
            rel="noopener noreferrer"
            class="wa-direct-link"
          >
            Chat WhatsApp: {WHATSAPP_DISPLAY}
          </a>
        </div>
      {:else}
        <ul class="cart-list">
          {#each items as { item, qty } (item.id)}
            <li class="cart-item">
              <img src={item.image} alt={item.name} />
              <div class="item-info">
                <strong>{item.name}</strong>
                <span>{formatRupiah(item.price)}</span>
              </div>
              <div class="qty-pill">
                <button type="button" on:click={() => onUpdateQty(item.id, -1)}>−</button>
                <span>{qty}</span>
                <button type="button" on:click={() => onUpdateQty(item.id, 1)}>+</button>
              </div>
            </li>
          {/each}
        </ul>

        <div class="extras-box">
          <span class="extras-title">Tambah Ekstra Topping / Saus:</span>
          <div class="extras-grid">
            {#each EXTRAS as ex}
              <button
                type="button"
                class="extra-chip"
                class:active={selectedExtras[ex.id]}
                on:click={() => toggleExtra(ex.id)}
              >
                <span>{ex.label}</span>
                <small>{formatRupiah(ex.price)}</small>
              </button>
            {/each}
          </div>
        </div>

        <form class="checkout-form" on:submit|preventDefault={submitOrder}>
          <label>
            Nama Pemesan
            <input type="text" bind:value={customerName} placeholder="Contoh: Mamacha" required />
          </label>
          <label>
            Catatan (opsional)
            <input type="text" bind:value={orderNote} placeholder="Tambahan chili oil / tanpa daun bawang" />
          </label>

          <div class="total-row">
            <span>Total</span>
            <strong>{formatRupiah(total)}</strong>
          </div>

          <button type="submit" class="checkout-btn">Kirim Pesanan via WhatsApp</button>
          <p class="wa-sub">WhatsApp &amp; Sosmed: {WHATSAPP_DISPLAY}</p>
        </form>
      {/if}
    </div>
  </aside>
{/if}

<style>
  .drawer-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(20, 18, 16, 0.36);
    backdrop-filter: blur(4px);
    z-index: 60;
  }

  .drawer {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    width: min(100vw, 410px);
    background: var(--bg-surface);
    z-index: 70;
    display: flex;
    flex-direction: column;
    box-shadow: -12px 0 40px rgba(0, 0, 0, 0.14);
  }

  .drawer-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 22px 24px;
    border-bottom: 1px solid var(--border-subtle);
  }

  .drawer-header h3 {
    font-family: var(--font-serif);
    font-size: 1.4rem;
  }

  .close-btn {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    border: 1px solid var(--border-subtle);
    background: transparent;
    font-size: 1.4rem;
    line-height: 1;
    cursor: pointer;
  }

  .drawer-body {
    flex: 1;
    overflow-y: auto;
    padding: 24px;
    display: flex;
    flex-direction: column;
  }

  .empty-cart,
  .order-success {
    margin: auto;
    text-align: center;
  }

  .empty-cart p {
    color: var(--text-secondary);
    margin-bottom: 16px;
  }

  .browse-link {
    display: inline-block;
    padding: 10px 22px;
    border-radius: 999px;
    background: var(--accent);
    color: #fff;
    font-size: 0.88rem;
    font-weight: 600;
  }

  .empty-extras-hint {
    margin-top: 26px;
    padding: 14px;
    border-radius: 16px;
    background: var(--bg-page);
    border: 1px solid var(--border-subtle);
  }

  .empty-extras-hint > span {
    display: block;
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--text-secondary);
    margin-bottom: 10px;
  }

  .hint-pills {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 6px;
  }

  .hint-pill {
    font-size: 0.74rem;
    font-weight: 600;
    padding: 4px 10px;
    border-radius: 999px;
    background: var(--bg-surface);
    color: var(--accent-maroon);
    border: 1px solid var(--border-subtle);
  }

  .wa-direct-link {
    display: inline-block;
    margin-top: 18px;
    font-size: 0.82rem;
    font-weight: 600;
    color: var(--accent);
  }

  .check-circle {
    width: 56px;
    height: 56px;
    border-radius: 50%;
    background: #2f7a3e;
    color: #fff;
    font-size: 1.5rem;
    display: grid;
    place-items: center;
    margin: 0 auto 14px;
  }

  .order-success h4 {
    font-family: var(--font-serif);
    font-size: 1.4rem;
    margin-bottom: 6px;
  }

  .order-success p {
    font-size: 0.9rem;
    color: var(--text-secondary);
  }

  .cart-list {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 16px;
    margin-bottom: 20px;
  }

  .cart-item {
    display: flex;
    align-items: center;
    gap: 14px;
    padding-bottom: 14px;
    border-bottom: 1px solid var(--border-subtle);
  }

  .cart-item img {
    width: 56px;
    height: 56px;
    border-radius: 50%;
    object-fit: cover;
  }

  .item-info {
    flex: 1;
    display: flex;
    flex-direction: column;
  }

  .item-info strong {
    font-size: 0.92rem;
  }

  .item-info span {
    font-size: 0.82rem;
    color: var(--text-secondary);
  }

  .qty-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 4px 10px;
    border-radius: 999px;
    background: var(--bg-page);
    font-weight: 700;
    font-size: 0.85rem;
  }

  .qty-pill button {
    border: none;
    background: none;
    cursor: pointer;
    font-size: 1rem;
    font-weight: 700;
  }

  .extras-box {
    margin-bottom: 20px;
    padding: 12px 14px;
    border-radius: 16px;
    background: var(--bg-page);
    border: 1px solid var(--border-subtle);
  }

  .extras-title {
    display: block;
    font-size: 0.78rem;
    font-weight: 700;
    color: var(--text-secondary);
    margin-bottom: 10px;
  }

  .extras-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .extra-chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 6px 12px;
    border-radius: 999px;
    border: 1px solid var(--border-subtle);
    background: var(--bg-surface);
    color: var(--text-primary);
    font-size: 0.78rem;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
  }

  .extra-chip small {
    font-size: 0.72rem;
    opacity: 0.8;
  }

  .extra-chip.active {
    background: var(--accent-maroon);
    border-color: var(--accent-maroon);
    color: #fff;
  }

  .checkout-form {
    margin-top: auto;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .checkout-form label {
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-size: 0.82rem;
    font-weight: 600;
    color: var(--text-secondary);
  }

  .checkout-form input {
    padding: 11px 14px;
    border-radius: 12px;
    border: 1px solid var(--border-subtle);
    font-size: 0.9rem;
    outline: none;
  }

  .checkout-form input:focus {
    border-color: var(--accent);
  }

  .total-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 10px;
    font-size: 1.05rem;
  }

  .checkout-btn {
    width: 100%;
    padding: 14px;
    border: none;
    border-radius: 999px;
    background: var(--accent);
    color: #fff;
    font-size: 0.94rem;
    font-weight: 600;
    cursor: pointer;
    box-shadow: var(--shadow-btn);
  }

  .checkout-btn:hover {
    background: var(--accent-hover);
  }

  .wa-sub {
    text-align: center;
    font-size: 0.78rem;
    color: var(--text-muted);
  }
</style>
