// ============================================================
//  rsvp-gate.js
//  RSVP form validation, submission, and the cinematic
//  zoom-out reveal animation that unveils the invitation.
// ============================================================

const RSVPGate = (() => {

  const STORAGE_KEY = 'wedding_rsvp_done';

  // ── Check if already submitted (skip gate on return visit) ─
  function hasSubmitted() {
    try { return !!localStorage.getItem(STORAGE_KEY); }
    catch (e) { return false; }
  }

  function markSubmitted() {
    try { localStorage.setItem(STORAGE_KEY, '1'); }
    catch (e) { /* private browsing — ignore */ }
  }

  // ── Validation helpers ────────────────────────────────────
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function showError(fieldId, errorId) {
    const field = document.getElementById(fieldId);
    const group = field && field.closest('.form-group');
    if (group) group.classList.add('has-error');
    if (field) field.classList.add('is-invalid');
  }

  function clearError(fieldId) {
    const field = document.getElementById(fieldId);
    const group = field && field.closest('.form-group');
    if (group) group.classList.remove('has-error');
    if (field) field.classList.remove('is-invalid');
  }

  function validateForm() {
    let valid = true;
    const name       = document.getElementById('rsvp-name');
    const email      = document.getElementById('rsvp-email');
    const attendance = document.querySelector('input[name="attendance"]:checked');

    if (!name || !name.value.trim()) {
      showError('rsvp-name', 'name-error');
      valid = false;
    } else {
      clearError('rsvp-name');
    }

    if (!email || !isValidEmail(email.value.trim())) {
      showError('rsvp-email', 'email-error');
      valid = false;
    } else {
      clearError('rsvp-email');
    }

    if (!attendance) {
      const attGroup = document.querySelector('.attendance-options')?.closest('.form-group');
      if (attGroup) attGroup.classList.add('has-error');
      valid = false;
    } else {
      const attGroup = document.querySelector('.attendance-options')?.closest('.form-group');
      if (attGroup) attGroup.classList.remove('has-error');
    }

    return valid;
  }

  // ── Cinematic reveal animation ────────────────────────────
  function playReveal() {
    const gate    = document.getElementById('rsvp-gate');
    const wrapper = document.getElementById('invitation-wrapper');

    if (!gate || !wrapper) return;

    // Invitation starts slightly scaled up, we animate it down to 1
    gsap.set(wrapper, { scale: 1.06, transformOrigin: 'center top' });

    const tl = gsap.timeline({
      onComplete: () => {
        gate.remove();
        // Refresh ScrollTrigger so it recalculates positions
        if (typeof ScrollTrigger !== 'undefined') {
          ScrollTrigger.refresh();
        }
        document.body.style.overflow = '';
        // Trigger hero entrance animations
        document.dispatchEvent(new CustomEvent('invitation:revealed'));
      }
    });

    // Gate fades out while invitation scales into place
    tl.to(gate, {
      opacity: 0,
      duration: 0.8,
      ease: 'power2.inOut',
    }, 0);

    tl.to(wrapper, {
      scale: 1,
      duration: 1.1,
      ease: 'power3.out',
    }, 0);
  }

  // ── Submit RSVP data ──────────────────────────────────────
  async function submitToFormspree(formspreeId, data) {
    const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Formspree submission failed');
  }

  async function submitToCPanel(data) {
    const formData = new FormData();
    Object.entries(data).forEach(([k, v]) => formData.append(k, v));
    const res = await fetch('submit.php', { method: 'POST', body: formData });
    if (!res.ok) throw new Error('PHP submission failed');
  }

  // ── Main init ─────────────────────────────────────────────
  function init(config) {
    const gate = document.getElementById('rsvp-gate');

    // Skip gate if already submitted
    if (hasSubmitted()) {
      if (gate) gate.remove();
      document.body.style.overflow = '';
      // Still fire the event so hero animations play
      setTimeout(() => {
        document.dispatchEvent(new CustomEvent('invitation:revealed'));
      }, 100);
      return;
    }

    // Lock scroll while gate is shown
    document.body.style.overflow = 'hidden';

    // Clear errors on input
    ['rsvp-name', 'rsvp-email'].forEach(id => {
      const el = document.getElementById(id);
      el && el.addEventListener('input', () => clearError(id));
    });

    // Handle form submission
    const form = document.getElementById('rsvp-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (!validateForm()) return;

      const btn = form.querySelector('.rsvp-submit-btn');
      if (btn) btn.classList.add('is-loading');

      const data = {
        name:       document.getElementById('rsvp-name').value.trim(),
        email:      document.getElementById('rsvp-email').value.trim(),
        attendance: document.querySelector('input[name="attendance"]:checked')?.value || '',
        couple:     `${config.partner1} & ${config.partner2}`,
        date:       config.date,
      };

      try {
        if (config.rsvpBackend === 'formspree' && config.formspreeId && config.formspreeId !== 'xpznabcd') {
          await submitToFormspree(config.formspreeId, data);
        } else if (config.rsvpBackend === 'cpanel') {
          await submitToCPanel(data);
        }
        // If no backend configured (demo mode), just proceed with animation
      } catch (err) {
        console.warn('RSVP submission warning:', err.message, '— proceeding to invitation anyway.');
      }

      markSubmitted();
      playReveal();
    });
  }

  return { init };
})();
