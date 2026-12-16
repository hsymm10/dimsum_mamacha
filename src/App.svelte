<script>
  import { onMount } from 'svelte';
  import Lenis from 'lenis';
  import Navbar from './lib/Navbar.svelte';
  import Hero from './lib/Hero.svelte';
  import MenuSection from './lib/MenuSection.svelte';
  import TestimonialSection from './lib/TestimonialSection.svelte';
  import CateringLocationSection from './lib/CateringLocationSection.svelte';
  import Footer from './lib/Footer.svelte';
  import CartDrawer from './lib/CartDrawer.svelte';

  let cart = {};
  let cartOpen = false;
  let lenis = null;

  $: cartCount = Object.values(cart).reduce((sum, entry) => sum + entry.qty, 0);

  $: if (lenis) {
    if (cartOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }

  onMount(() => {
    lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    function handleAnchorClick(e) {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.querySelector(hash);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: -72, duration: 1.2 });
      }
    }

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenis = null;
    };
  });

  function addToCart(item) {
    const existing = cart[item.id];
    cart = {
      ...cart,
      [item.id]: {
        item,
        qty: existing ? existing.qty + 1 : 1
      }
    };
  }

  function updateQty(id, delta) {
    const existing = cart[id];
    if (!existing) return;
    const nextQty = existing.qty + delta;
    if (nextQty <= 0) {
      const { [id]: _, ...rest } = cart;
      cart = rest;
    } else {
      cart = {
        ...cart,
        [id]: { ...existing, qty: nextQty }
      };
    }
  }

  function clearCart() {
    cart = {};
  }
</script>

<div class="page-shell">
  <Navbar {cartCount} onOpenCart={() => (cartOpen = true)} />

  <main>
    <Hero />
    <MenuSection {cart} onAdd={addToCart} onUpdateQty={updateQty} />
    <TestimonialSection />
    <CateringLocationSection />
  </main>

  <Footer />

  <CartDrawer
    open={cartOpen}
    {cart}
    onClose={() => (cartOpen = false)}
    onUpdateQty={updateQty}
    onClear={clearCart}
  />
</div>
