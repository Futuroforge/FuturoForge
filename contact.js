'use strict';
(() => {
  const box = document.getElementById('contact-message');
  const link = document.getElementById('contact-email');
  const dictate = document.getElementById('contact-dictate');
  if (!box || !link || !dictate) return;
  const recipient = 'mailto:info@futuroforge.com';
  const subject = encodeURIComponent('Επικοινωνία μέσω FuturoForge');
  function sync() {
    const raw = box.value.slice(0, 400).trim();
    // Discard a lone surrogate (including a split pair at the length limit).
    const clean = Array.from(raw, ch => ch.length === 1 && /[\uD800-\uDFFF]/.test(ch) ? '\uFFFD' : ch).join('');
    const body = clean.replace(/\r\n|\r|\n/g, '\r\n');
    link.href = recipient + '?subject=' + subject + (body ? '&body=' + encodeURIComponent(body) : '');
  }
  box.addEventListener('input', sync);
  link.addEventListener('click', sync);
  dictate.addEventListener('click', () => box.focus());
  dictate.hidden = false;
  sync();
})();
