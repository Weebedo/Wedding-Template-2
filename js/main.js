// ============================================================
//  main.js
//  Entry point. Bootstraps everything in the correct order.
// ============================================================

(function () {
  'use strict';

  // Guard: config must be loaded
  if (typeof weddingConfig === 'undefined') {
    console.error('weddingConfig.js must be loaded before main.js');
    return;
  }

  const cfg = weddingConfig;

  // 1. Build all DOM sections from config
  DomBuilder.build(cfg);

  // 2. Start petal rain (ambient, runs continuously)
  PetalRain.init(cfg.petalColor);

  // 3. Init RSVP gate (blocks the invitation until form is submitted)
  RSVPGate.init(cfg);

  // 4. Register scroll animations — called AFTER the gate is dismissed
  //    so ScrollTrigger measures correct element positions
  document.addEventListener('invitation:revealed', () => {
    ScrollReveals.init();
    playHeroEntrance();
  });

  // 5. If gate was already skipped (return visitor), the event fires
  //    from RSVPGate.init immediately — no extra handling needed here.

  // ── Hero entrance animation ─────────────────────────────────
  function playHeroEntrance() {
    if (typeof gsap === 'undefined') return;

    const tl = gsap.timeline({ delay: 0.1 });

    tl.to('.hero-eyebrow', {
      opacity: 1, y: 0,
      duration: 0.7, ease: 'power3.out',
      from: { opacity: 0, y: 20 },
    });

    tl.to('.hero-names', {
      opacity: 1,
      duration: 0.9, ease: 'power3.out',
    }, '-=0.4');

    tl.to('.hero-date', {
      opacity: 1,
      duration: 0.7, ease: 'power3.out',
    }, '-=0.5');

    tl.to('.hero-tagline', {
      opacity: 1,
      duration: 0.6, ease: 'power3.out',
    }, '-=0.4');

    tl.to('.scroll-cue', {
      opacity: 1,
      duration: 0.6, ease: 'power3.out',
    }, '-=0.2');
  }

})();
