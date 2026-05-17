// ============================================================
//  petal-rain.js
//  Creates floating petal elements. CSS handles all motion.
//  No JS runs per-frame — fully GPU composited.
// ============================================================

const PetalRain = (() => {

  const PETAL_COUNT = 18;

  function random(min, max) {
    return Math.random() * (max - min) + min;
  }

  function createPetal(container, petalColor) {
    const petal = document.createElement('div');
    petal.className = 'petal';

    // Randomise position, timing, size, and drift direction
    const left        = random(0, 100);           // % across viewport
    const delay       = random(0, 14);            // seconds
    const duration    = random(9, 16);            // seconds
    const size        = random(8, 18);            // px
    const drift       = random(-60, 60);          // px horizontal drift
    const opacity     = random(0.4, 0.85);

    petal.style.cssText = `
      left: ${left}%;
      animation-delay: -${delay}s;
      animation-duration: ${duration}s;
      width: ${size}px;
      height: ${size}px;
      --drift: ${drift}px;
      opacity: 0;
    `;

    // Dark Luxe: gold star/diamond sparkle instead of a petal
    const hexColor = (petalColor || '#d4af6a').replace('#', '%23');
    petal.style.backgroundImage = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpolygon points='10,2 11.5,8.5 18,10 11.5,11.5 10,18 8.5,11.5 2,10 8.5,8.5' fill='${hexColor}'/%3E%3C/svg%3E")`;

    container.appendChild(petal);
  }

  function init(petalColor) {
    const container = document.getElementById('petal-container');
    if (!container) return;

    for (let i = 0; i < PETAL_COUNT; i++) {
      createPetal(container, petalColor);
    }
  }

  return { init };
})();
