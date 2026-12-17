<script>
  import { onMount, tick } from 'svelte';
  import { CATEGORIES, MENU_ITEMS, formatRupiah } from './data.js';
  import Garnishes from './Garnishes.svelte';
  import { reveal } from './scroll.js';

  export let cart = {};
  export let onAdd = (item) => {};
  export let onUpdateQty = (id, delta) => {};

  let activeCategory = 'ori';
  let viewportEl;
  let trackEl;

  let scrollOffset = 0;
  let singleSetWidth = 0;
  let isDragging = false;
  let isHovered = false;
  let hasDragged = false;
  let startX = 0;
  let startOffset = 0;

  $: visibleItems = MENU_ITEMS.filter((item) => item.category === activeCategory);
  $: loopItems = [...visibleItems, ...visibleItems, ...visibleItems];

  function normalizeOffset(val) {
    if (!singleSetWidth) return 0;
    let next = val % singleSetWidth;
    if (next < 0) next += singleSetWidth;
    return next;
  }

  function applyTransform() {
    if (trackEl) {
      trackEl.style.transform = `translate3d(${-scrollOffset.toFixed(2)}px, 0, 0)`;
    }
  }

  function measure() {
    if (!trackEl) return;
    singleSetWidth = trackEl.scrollWidth / 3;
    scrollOffset = normalizeOffset(scrollOffset);
    applyTransform();
  }

  async function selectCategory(catId) {
    activeCategory = catId;
    scrollOffset = 0;
    await tick();
    measure();
  }

  function onPointerDown(e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    isDragging = true;
    hasDragged = false;
    startX = e.clientX;
    startOffset = scrollOffset;
  }

  function onPointerMove(e) {
    if (!isDragging) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 6) {
      hasDragged = true;
    }
    scrollOffset = normalizeOffset(startOffset - dx);
    applyTransform();
  }

  function onPointerUp() {
    if (!isDragging) return;
    isDragging = false;
    setTimeout(() => {
      hasDragged = false;
    }, 40);
  }

  function onClickCapture(e) {
    if (hasDragged) {
      e.preventDefault();
      e.stopPropagation();
    }
  }

  function onKeyDown(e) {
    if (e.key === 'ArrowRight') {
      scrollOffset = normalizeOffset(scrollOffset + 120);
      applyTransform();
    } else if (e.key === 'ArrowLeft') {
      scrollOffset = normalizeOffset(scrollOffset - 120);
      applyTransform();
    }
  }

  function onWheel(e) {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 0) {
      e.preventDefault();
      scrollOffset = normalizeOffset(scrollOffset + e.deltaX);
      applyTransform();
    }
  }

  onMount(() => {
    measure();
    window.addEventListener('resize', measure, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', onPointerUp, { passive: true });

    let rafId;
    let lastTime = performance.now();
    const SPEED_PX_PER_SEC = 42;

    function tickLoop(now) {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isDragging && !isHovered && singleSetWidth > 0) {
        scrollOffset = normalizeOffset(scrollOffset + SPEED_PX_PER_SEC * dt);
        applyTransform();
      }

      rafId = requestAnimationFrame(tickLoop);
    }

    rafId = requestAnimationFrame(tickLoop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', measure);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
    };
  });
</script>

<section id="menu" class="menu-section">
  <Garnishes variant="garlic" className="menu-garlic" speed={0.25} rotate={-16} />
  <Garnishes variant="star-anise" className="menu-anise" speed={0.32} rotate={28} />
  <Garnishes variant="chili" className="menu-chili" speed={0.2} rotate={-20} baseRotate={35} />

  <div class="container menu-container">
    <div class="section-header" use:reveal={{ y: 36, duration: 800 }}>
      <h2>Menu Spesial Kami</h2>
      <p>Sajikan kehangatan dimsum pilihan tanpa ragu.</p>

      <div class="tabs" role="tablist" aria-label="Kategori menu dimsum">
        {#each CATEGORIES as cat}
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === cat.id}
            class="tab-btn"
            class:active={activeCategory === cat.id}
            on:click={() => selectCategory(cat.id)}
          >
            {cat.label}
          </button>
        {/each}
      </div>
    </div>

    <div
      bind:this={viewportEl}
      class="plates-viewport"
      class:dragging={isDragging}
      role="tabpanel"
      tabindex="0"
      aria-label="Daftar menu dimsum geser horizontal"
      use:reveal={{ y: 40, duration: 850 }}
      on:pointerdown={onPointerDown}
      on:click|capture={onClickCapture}
      on:keydown={onKeyDown}
      on:wheel={onWheel}
      on:mouseenter={() => (isHovered = true)}
      on:mouseleave={() => (isHovered = false)}
    >
      <div bind:this={trackEl} class="plates-track">
        {#each loopItems as item, idx (`${item.id}-${idx}`)}
          <article class="plate-card">
            <div class="plate-image-wrap">
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                draggable="false"
                style="object-position: {item.imagePos || 'center center'};"
              />
              <span class="plate-tag">{item.tag}</span>
            </div>

            <div class="plate-body">
              <h3>{item.name}</h3>
              {#if item.include}
                <span class="plate-include">{item.include}</span>
              {/if}
              <p class="plate-desc">{item.description}</p>
              <div class="plate-footer">
                <span class="plate-price">{formatRupiah(item.price)}</span>

                {#if cart[item.id]}
                  <div class="qty-control" aria-label="Atur jumlah {item.name}">
                    <button type="button" on:click={() => onUpdateQty(item.id, -1)} aria-label="Kurangi">−</button>
                    <span>{cart[item.id].qty}</span>
                    <button type="button" on:click={() => onUpdateQty(item.id, 1)} aria-label="Tambah">+</button>
                  </div>
                {:else}
                  <button type="button" class="add-btn" on:click={() => onAdd(item)}>
                    + Pesan
                  </button>
                {/if}
              </div>
            </div>
          </article>
        {/each}
      </div>
    </div>

    <div class="addons-bar" use:reveal={{ y: 20, duration: 700 }}>
      <span class="addons-label">Ekstra Topping:</span>
      <div class="addons-pills">
        <span class="addon-pill">+ Keju 2k</span>
        <span class="addon-pill">+ Chili Oil 2k</span>
        <span class="addon-pill">+ Saus Mentai 3k</span>
      </div>
    </div>
  </div>
</section>

<style>
  .menu-section {
    position: relative;
    padding: 88px 0 96px;
    overflow: hidden;
  }

  .menu-container {
    position: relative;
    z-index: 2;
  }

  .section-header {
    text-align: center;
    max-width: 560px;
    margin: 0 auto 48px;
  }

  .section-header h2 {
    font-family: var(--font-serif);
    font-size: clamp(2rem, 3.6vw, 2.75rem);
    font-weight: 700;
    color: var(--text-primary);
    margin-bottom: 10px;
    letter-spacing: -0.015em;
  }

  .section-header p {
    font-size: 0.96rem;
    color: var(--text-secondary);
    margin-bottom: 30px;
  }

  .tabs {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 28px;
    border-bottom: 1px solid var(--border-subtle);
    padding-bottom: 2px;
  }

  .tab-btn {
    position: relative;
    background: none;
    border: none;
    padding: 10px 4px 12px;
    font-size: 0.94rem;
    font-weight: 500;
    color: var(--text-muted);
    cursor: pointer;
    transition: color 0.2s ease;
  }

  .tab-btn:hover {
    color: var(--text-primary);
  }

  .tab-btn.active {
    color: var(--text-primary);
    font-weight: 600;
  }

  .tab-btn.active::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: -2px;
    height: 2.5px;
    border-radius: 999px;
    background: var(--accent);
  }

  .plates-viewport {
    position: relative;
    overflow: hidden;
    padding: 14px 0 20px;
    cursor: grab;
    user-select: none;
    -webkit-user-select: none;
    touch-action: pan-y;
    mask-image: linear-gradient(to right, transparent 0%, #000 3.5%, #000 96.5%, transparent 100%);
    -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 3.5%, #000 96.5%, transparent 100%);
  }

  .plates-viewport.dragging {
    cursor: grabbing;
  }

  .plates-track {
    display: flex;
    width: max-content;
    will-change: transform;
  }

  .plate-card {
    flex: 0 0 360px;
    margin-right: 36px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .plate-image-wrap {
    position: relative;
    width: 276px;
    aspect-ratio: 1 / 1;
    border-radius: 50%;
    border: 5px solid var(--bg-surface);
    overflow: hidden;
    box-shadow: var(--shadow-plate);
    margin-bottom: 24px;
    background: var(--bg-surface);
    transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease;
  }

  .plate-card:hover .plate-image-wrap {
    transform: translateY(-6px) scale(1.02);
    box-shadow: 0 30px 56px -12px rgba(25, 22, 18, 0.2);
  }

  .plate-image-wrap img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    pointer-events: none;
  }

  .plate-tag {
    position: absolute;
    bottom: 14px;
    left: 50%;
    transform: translateX(-50%);
    padding: 4px 12px;
    border-radius: 999px;
    background: var(--accent-maroon);
    font-size: 0.72rem;
    font-weight: 700;
    color: var(--bg-surface);
    box-shadow: 0 4px 12px rgba(22, 18, 16, 0.2);
    white-space: nowrap;
  }

  .addons-bar {
    position: relative;
    z-index: 3;
    margin: 36px auto 0;
    width: fit-content;
    max-width: 100%;
    padding: 10px 18px;
    border-radius: 999px;
    background: var(--bg-surface);
    border: 1px solid var(--border-subtle);
    box-shadow: var(--shadow-pill);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    gap: 10px 14px;
  }

  .addons-label {
    font-size: 0.84rem;
    font-weight: 700;
    color: var(--text-secondary);
  }

  .addons-pills {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    gap: 8px;
  }

  .addon-pill {
    padding: 6px 14px;
    border-radius: 999px;
    background: var(--accent-soft);
    color: var(--accent-maroon);
    font-weight: 700;
    font-size: 0.8rem;
    border: 1px solid rgba(142, 36, 32, 0.14);
    white-space: nowrap;
  }

  .plate-body {
    max-width: 300px;
    display: flex;
    flex-direction: column;
    align-items: center;
    flex: 1;
  }

  .plate-body h3 {
    font-family: var(--font-serif);
    font-size: 1.32rem;
    font-weight: 700;
    color: var(--text-primary);
    margin-bottom: 6px;
  }

  .plate-include {
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--accent);
    margin-bottom: 8px;
  }

  .plate-desc {
    font-size: 0.87rem;
    color: var(--text-secondary);
    line-height: 1.65;
    margin-bottom: 18px;
  }

  .plate-footer {
    margin-top: auto;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 14px;
  }

  .plate-price {
    font-size: 0.98rem;
    font-weight: 700;
    color: var(--text-primary);
  }

  .add-btn {
    padding: 8px 18px;
    border-radius: 999px;
    border: 1px solid rgba(242, 84, 45, 0.35);
    background: var(--accent-soft);
    color: var(--accent);
    font-size: 0.82rem;
    font-weight: 700;
    cursor: pointer;
    transition: background-color 0.2s ease, color 0.2s ease, transform 0.15s ease;
  }

  .add-btn:hover {
    background: var(--accent);
    color: #fff;
    transform: translateY(-1px);
  }

  .qty-control {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 4px 10px;
    border-radius: 999px;
    background: var(--accent);
    color: #fff;
    font-size: 0.85rem;
    font-weight: 700;
  }

  .qty-control button {
    background: none;
    border: none;
    color: #fff;
    font-size: 1rem;
    font-weight: 700;
    cursor: pointer;
    width: 20px;
    height: 20px;
    display: grid;
    place-items: center;
  }

  :global(.menu-garlic) {
    width: 68px;
    bottom: 24px;
    left: 6%;
  }

  :global(.menu-anise) {
    width: 58px;
    top: 64px;
    right: 7%;
  }

  :global(.menu-chili) {
    width: 52px;
    bottom: 36px;
    right: 5%;
    transform: rotate(35deg);
  }

  @media (max-width: 1024px) {
    .menu-section {
      padding: 72px 0 80px;
    }

    .plate-card {
      flex: 0 0 300px;
      margin-right: 28px;
    }

    .plate-image-wrap {
      width: 236px;
    }
  }

  @media (max-width: 640px) {
    .menu-section {
      padding: 56px 0 64px;
    }

    .section-header {
      margin-bottom: 36px;
    }

    .tabs {
      flex-wrap: wrap;
      gap: 8px 18px;
    }

    .tab-btn {
      font-size: 0.85rem;
      padding: 8px 2px 10px;
    }

    .plate-card {
      flex: 0 0 264px;
      margin-right: 22px;
    }

    .plate-image-wrap {
      width: 216px;
    }

    .addons-bar {
      width: 100%;
      max-width: 360px;
      flex-direction: column;
      gap: 10px;
      padding: 14px 16px;
      border-radius: 20px;
      margin-top: 28px;
    }

    :global(.menu-anise) {
      width: 32px;
      top: 12px;
      right: 3%;
      opacity: 0.55;
    }

    :global(.menu-garlic),
    :global(.menu-chili) {
      display: none;
    }
  }
</style>
