/**
 * Calm, Data-Aware Optical Reticle Cursor
 * - Desktop fine-pointer only; honors prefers-reduced-motion.
 * - Shows subtle precision ring + contextual telemetry pill on hover.
 * - Cleanly steps aside (fades out) inside SQL editors & data tables so typing/selecting feels 100% native.
 */
const STORAGE_KEY = 'data-himslf-reticle';

export function initOpticalCursor(toggleBtn) {
  const reticle = document.getElementById('optical-reticle');
  const labelEl = document.getElementById('reticle-label');
  if (!reticle || !labelEl) return;

  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let enabled = isFinePointer && !prefersReduced && localStorage.getItem(STORAGE_KEY) !== 'off';

  const syncToggleUi = () => {
    document.body.classList.toggle('reticle-enabled', enabled);
    if (toggleBtn) {
      toggleBtn.textContent = enabled ? 'Reticle: ON' : 'Reticle: OFF';
      toggleBtn.setAttribute('aria-pressed', String(enabled));
      if (!isFinePointer) toggleBtn.style.display = 'none';
    }
  };

  syncToggleUi();

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      enabled = !enabled;
      localStorage.setItem(STORAGE_KEY, enabled ? 'on' : 'off');
      syncToggleUi();
    });
  }

  if (!isFinePointer) return;

  let targetX = -100;
  let targetY = -100;
  let currentX = -100;
  let currentY = -100;
  let visible = false;
  let rafId = null;

  const updatePointerGlow = (clientX, clientY) => {
    if (prefersReduced) return;
    const xPct = ((clientX / window.innerWidth) * 100).toFixed(1) + '%';
    const yPct = ((clientY / window.innerHeight) * 100).toFixed(1) + '%';
    document.documentElement.style.setProperty('--mx', xPct);
    document.documentElement.style.setProperty('--my', yPct);
  };

  const tick = () => {
    currentX += (targetX - currentX) * 0.24;
    currentY += (targetY - currentY) * 0.24;
    reticle.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;

    const dx = Math.abs(targetX - currentX);
    const dy = Math.abs(targetY - currentY);
    if (dx > 0.1 || dy > 0.1) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null;
    }
  };

  const inspectTarget = (el) => {
    if (!enabled || !el) return;

    const nativeZone = el.closest('[data-cursor-native], textarea, input[type="text"], input[type="search"]');
    if (nativeZone) {
      reticle.classList.add('is-retracted');
      reticle.classList.remove('is-active');
      labelEl.textContent = '';
      return;
    }

    reticle.classList.remove('is-retracted');
    const tagged = el.closest('[data-cursor]');
    if (tagged) {
      const hint = tagged.getAttribute('data-cursor') || '';
      reticle.classList.add('is-active');
      labelEl.textContent = hint;
    } else {
      reticle.classList.remove('is-active');
      labelEl.textContent = '';
    }
  };

  window.addEventListener(
    'pointermove',
    (e) => {
      updatePointerGlow(e.clientX, e.clientY);
      if (!enabled) return;

      targetX = e.clientX;
      targetY = e.clientY;
      reticle.classList.toggle('is-flip-left', e.clientX > window.innerWidth - 220);
      if (!visible) {
        currentX = targetX;
        currentY = targetY;
        visible = true;
        reticle.classList.add('is-visible');
      }
      inspectTarget(e.target);
      if (!rafId) rafId = requestAnimationFrame(tick);
    },
    { passive: true }
  );

  document.addEventListener('pointerleave', () => {
    visible = false;
    reticle.classList.remove('is-visible', 'is-active');
  });

  document.addEventListener('pointerdown', () => {
    if (enabled) reticle.classList.add('is-pressed');
  });

  document.addEventListener('pointerup', () => {
    reticle.classList.remove('is-pressed');
  });
}
