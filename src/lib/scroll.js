/**
 * Scroll-triggered reveal action using IntersectionObserver.
 * Animates elements smoothly into view as the user scrolls down the page.
 */
export function reveal(node, options = {}) {
  const {
    delay = 0,
    duration = 850,
    x = 0,
    y = 36,
    scale = 0.96,
    rotate = 0,
    threshold = 0.14
  } = options;

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    return {};
  }

  node.style.opacity = '0';
  node.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale}) rotate(${rotate}deg)`;
  node.style.transition = `opacity ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`;
  node.style.willChange = 'opacity, transform';

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          node.style.opacity = '1';
          node.style.transform = 'translate3d(0, 0, 0) scale(1) rotate(0deg)';
          observer.unobserve(node);
          setTimeout(() => {
            node.style.willChange = 'auto';
          }, duration + delay + 50);
        }
      }
    },
    {
      threshold,
      rootMargin: '0px 0px -50px 0px'
    }
  );

  observer.observe(node);

  return {
    destroy() {
      observer.disconnect();
    }
  };
}

/**
 * Continuous scroll-linked parallax & subtle rotation action.
 * Moves and rotates plates/garnishes smoothly as the user scrolls.
 */
export function parallax(node, options = {}) {
  const { speed = 0.1, rotate = 0, baseRotate = 0 } = options;

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    return {};
  }

  let rafId = null;

  function update() {
    rafId = null;
    const rect = node.getBoundingClientRect();
    const viewH = window.innerHeight || 800;
    const centerOffset = rect.top + rect.height / 2 - viewH / 2;
    const norm = Math.max(-1.5, Math.min(1.5, centerOffset / viewH));
    const ty = norm * speed * -140;
    const deg = baseRotate + norm * rotate;
    node.style.transform = `translate3d(0, ${ty.toFixed(2)}px, 0) rotate(${deg.toFixed(2)}deg)`;
  }

  function onScroll() {
    if (!rafId) {
      rafId = requestAnimationFrame(update);
    }
  }

  node.style.willChange = 'transform';
  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  return {
    destroy() {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    }
  };
}
