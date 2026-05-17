// ============================================================
//  scroll-reveals.js
//  All GSAP ScrollTrigger animations.
//  Called after the RSVP gate is dismissed so element
//  positions are correct when triggers register.
// ============================================================

const ScrollReveals = (() => {

  function init() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      console.warn('GSAP or ScrollTrigger not loaded — scroll animations disabled.');
      // Make everything visible so the page still looks fine
      document.querySelectorAll('.section-title, .detail-card, .story-entry, .gallery-item, .schedule-row, .video-wrapper, .map-container').forEach(el => {
        el.style.opacity = '1';
      });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    // ── Shared defaults ──────────────────────────────────────
    const defaults = { ease: 'power3.out', once: true };

    // ── Section titles ───────────────────────────────────────
    gsap.utils.toArray('.reveal-title').forEach(title => {
      gsap.fromTo(title,
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.9, ease: defaults.ease,
          scrollTrigger: { trigger: title, start: 'top 88%', once: true },
        }
      );
    });

    // ── Details cards (stagger) ──────────────────────────────
    const detailCards = gsap.utils.toArray('.detail-card');
    if (detailCards.length) {
      gsap.fromTo(detailCards,
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: defaults.ease,
          scrollTrigger: { trigger: '#details-grid', start: 'top 80%', once: true },
        }
      );
    }

    // ── Story entries (alternating slide in) ─────────────────
    gsap.utils.toArray('.story-entry').forEach((entry, i) => {
      const isLeft = entry.classList.contains('entry-left');
      const xFrom  = isLeft ? -60 : 60;

      gsap.fromTo(entry,
        { x: xFrom, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 0.9, ease: defaults.ease,
          scrollTrigger: { trigger: entry, start: 'top 80%', once: true },
        }
      );
    });

    // ── Story SVG line draw (scrub) ───────────────────────────
    const svgLine = document.querySelector('#story-svg-line line');
    const storySection = document.getElementById('story');
    if (svgLine && storySection) {
      const lineLength = svgLine.getTotalLength ? svgLine.getTotalLength() : 100;
      gsap.set(svgLine, { strokeDasharray: lineLength, strokeDashoffset: lineLength });
      gsap.to(svgLine, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: storySection,
          start: 'top center',
          end: 'bottom center',
          scrub: 1,
        },
      });
    }

    // ── Gallery images (stagger) ─────────────────────────────
    const galleryItems = gsap.utils.toArray('.gallery-item');
    if (galleryItems.length) {
      gsap.fromTo(galleryItems,
        { scale: 0.9, opacity: 0 },
        {
          scale: 1, opacity: 1, duration: 0.65, stagger: 0.08, ease: defaults.ease,
          scrollTrigger: { trigger: '#gallery-grid', start: 'top 82%', once: true },
        }
      );
    }

    // ── Video wrapper ─────────────────────────────────────────
    const videoWrapper = document.querySelector('.video-wrapper');
    if (videoWrapper) {
      gsap.fromTo(videoWrapper,
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.9, ease: defaults.ease,
          scrollTrigger: { trigger: videoWrapper, start: 'top 82%', once: true },
        }
      );
    }

    // ── Schedule rows (stagger from left) ────────────────────
    const scheduleRows = gsap.utils.toArray('.schedule-row');
    if (scheduleRows.length) {
      gsap.fromTo(scheduleRows,
        { x: -40, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: defaults.ease,
          scrollTrigger: { trigger: '#schedule-list', start: 'top 80%', once: true },
        }
      );
    }

    // ── Map ───────────────────────────────────────────────────
    const mapContainer = document.querySelector('.map-container');
    if (mapContainer) {
      gsap.fromTo(mapContainer,
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.9, ease: defaults.ease,
          scrollTrigger: { trigger: mapContainer, start: 'top 82%', once: true },
        }
      );
    }
  }

  return { init };
})();
