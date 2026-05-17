// ============================================================
//  dom-builder.js
//  Reads weddingConfig and renders all dynamic sections into the DOM
// ============================================================

const DomBuilder = (() => {

  // ── Apply CSS custom properties from config palette ────────
  function applyTheme(config) {
    const r = document.documentElement.style;
    r.setProperty('--color-primary',   config.palette.primary);
    r.setProperty('--color-secondary', config.palette.secondary);
    r.setProperty('--color-accent',    config.palette.accent);
    r.setProperty('--color-dark',      config.palette.dark);
    r.setProperty('--color-light',     config.palette.light);
    r.setProperty('--petal-color',     config.petalColor);

    // Update font if changed from default
    r.setProperty('--font-display', `"${config.fonts.display}", Georgia, serif`);
    r.setProperty('--font-body',    `"${config.fonts.body}", system-ui, sans-serif`);
  }

  // ── Fill in static text fields ─────────────────────────────
  function fillStaticText(config) {
    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };

    // Gate
    set('gate-partner1', config.partner1);
    set('gate-partner2', config.partner2);
    set('gate-initial1', config.partner1.charAt(0));
    set('gate-initial2', config.partner2.charAt(0));

    // Hero
    set('hero-partner1', config.partner1);
    set('hero-partner2', config.partner2);
    set('hero-date',     config.date);
    set('hero-tagline',  config.heroTagline);
    set('hero-initial1', config.partner1.charAt(0));
    set('hero-initial2', config.partner2.charAt(0));

    // Hero background image
    const hero = document.getElementById('hero');
    if (hero) {
      hero.style.setProperty('--hero-bg', `url('${config.heroImage}')`);
      // Trigger the subtle zoom-out-on-load effect
      requestAnimationFrame(() => hero.classList.add('loaded'));
    }

    // Video title
    set('video-title', config.videoTitle || 'Our Story');

    // Footer
    set('footer-partner1', config.partner1);
    set('footer-partner2', config.partner2);
    set('footer-date',     config.date);
    set('footer-tagline',  config.footerTagline);
    set('footer-hashtag',  config.hashtag);
    set('footer-initial1', config.partner1.charAt(0));
    set('footer-initial2', config.partner2.charAt(0));

    const instaEl = document.getElementById('footer-instagram');
    if (instaEl) instaEl.textContent = config.instagramHandle || '';

    // Page title
    document.title = `${config.partner1} & ${config.partner2} — Wedding Invitation`;
  }

  // ── Wedding Details Cards ──────────────────────────────────
  const detailIcons = {
    date: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
    </svg>`,
    time: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 15"/>
    </svg>`,
    venue: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 22s-8-4.5-8-11.8A8 8 0 0112 2a8 8 0 018 8.2c0 7.3-8 11.8-8 11.8z"/><circle cx="12" cy="10" r="3"/>
    </svg>`,
    dresscode: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 2L8 7H5l-2 5h18l-2-5h-3L12 2z"/><path d="M5 12v9h14v-9"/>
    </svg>`,
  };

  function buildDetails(config) {
    const grid = document.getElementById('details-grid');
    if (!grid) return;

    const items = [
      { icon: detailIcons.date,     label: 'Date',       value: config.date },
      { icon: detailIcons.time,     label: 'Time',       value: config.time },
      { icon: detailIcons.venue,    label: 'Venue',      value: config.venueName },
      { icon: detailIcons.dresscode, label: 'Dress Code', value: config.dressCode },
    ];

    grid.innerHTML = items.map(item => `
      <div class="detail-card">
        <div class="detail-icon">${item.icon}</div>
        <p class="detail-label">${item.label}</p>
        <p class="detail-value">${item.value}</p>
      </div>
    `).join('');
  }

  // ── Our Story Timeline ─────────────────────────────────────
  function buildStory(config) {
    const timeline = document.getElementById('story-timeline');
    if (!timeline) return;

    const entries = config.story.map((entry, i) => {
      const side = i % 2 === 0 ? 'entry-left' : 'entry-right';
      return `
        <div class="story-entry ${side}">
          <div class="story-text">
            <p class="story-date">${entry.date}</p>
            <h3 class="story-title">${entry.title}</h3>
            <p class="story-description">${entry.description}</p>
          </div>
          <div class="story-dot">
            <div class="story-dot-inner"></div>
          </div>
          <div class="story-img">
            <img src="${entry.image}" alt="${entry.title}" loading="lazy" />
          </div>
        </div>
      `;
    }).join('');

    // Keep the SVG line element, insert entries after it
    const lineEl = timeline.querySelector('.story-line');
    if (lineEl) {
      lineEl.insertAdjacentHTML('afterend', entries);
    } else {
      timeline.innerHTML = entries;
    }
  }

  // ── Gallery ───────────────────────────────────────────────
  function buildGallery(config) {
    const grid = document.getElementById('gallery-grid');
    if (!grid) return;

    grid.innerHTML = config.gallery.map((src, i) => `
      <div class="gallery-item" data-src="${src}" role="button" tabindex="0" aria-label="View photo ${i + 1}">
        <img src="${src}" alt="Wedding photo ${i + 1}" loading="lazy" />
      </div>
    `).join('');

    // Lightbox click handlers
    grid.querySelectorAll('.gallery-item').forEach(item => {
      item.addEventListener('click', () => openLightbox(item.dataset.src));
      item.addEventListener('keydown', e => { if (e.key === 'Enter') openLightbox(item.dataset.src); });
    });
  }

  function openLightbox(src) {
    const lb = document.getElementById('lightbox');
    const img = document.getElementById('lightbox-img');
    if (!lb || !img) return;
    img.src = src;
    lb.classList.add('is-open');
    lb.removeAttribute('aria-hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    const lb = document.getElementById('lightbox');
    if (!lb) return;
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function initLightbox() {
    const lb = document.getElementById('lightbox');
    const closeBtn = document.getElementById('lightbox-close');
    if (!lb) return;

    closeBtn && closeBtn.addEventListener('click', closeLightbox);
    lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
  }

  // ── Video ─────────────────────────────────────────────────
  function buildVideo(config) {
    const wrapper = document.getElementById('video-wrapper');
    if (!wrapper) return;

    if (config.videoType === 'local') {
      wrapper.innerHTML = `
        <video controls preload="none" poster="${config.videoPoster}">
          <source src="${config.videoSrc}" type="video/mp4" />
          Your browser does not support video playback.
        </video>
      `;
    } else {
      // YouTube or Vimeo embed
      wrapper.innerHTML = `
        <div class="video-iframe-wrapper">
          <iframe
            src="${config.videoSrc}"
            title="${config.videoTitle || 'Wedding Video'}"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
            loading="lazy"
          ></iframe>
        </div>
      `;
    }
  }

  // ── Day Schedule ──────────────────────────────────────────
  function buildSchedule(config) {
    const list = document.getElementById('schedule-list');
    if (!list) return;

    list.innerHTML = config.schedule.map(item => `
      <div class="schedule-row">
        <p class="schedule-time">${item.time}</p>
        <div class="schedule-content">
          <h3 class="schedule-event">${item.event}</h3>
          <p class="schedule-description">${item.description}</p>
        </div>
      </div>
    `).join('');
  }

  // ── Location / Map ────────────────────────────────────────
  function buildMap(config) {
    const iframeWrapper = document.getElementById('map-iframe-wrapper');
    const card = document.getElementById('map-card');

    if (iframeWrapper && config.googleMapsEmbedUrl) {
      iframeWrapper.innerHTML = `
        <iframe
          src="${config.googleMapsEmbedUrl}"
          title="Wedding Venue Location"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          allowfullscreen
        ></iframe>
      `;
    }

    if (card) {
      const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(config.venueName + ' ' + config.venueAddress)}`;
      card.innerHTML = `
        <p class="map-venue-name">${config.venueName}</p>
        <p class="map-venue-address">${config.venueAddress}</p>
        <a href="${mapsLink}" target="_blank" rel="noopener noreferrer" class="map-directions-link">
          Get Directions →
        </a>
      `;
    }
  }

  // ── Public init ───────────────────────────────────────────
  function build(config) {
    applyTheme(config);
    fillStaticText(config);
    buildDetails(config);
    buildStory(config);
    buildGallery(config);
    buildVideo(config);
    buildSchedule(config);
    buildMap(config);
    initLightbox();
  }

  return { build };
})();
