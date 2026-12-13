(() => {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const off = () => reduce.matches || root.dataset.motion === 'off';

  // 1. подсветка границы блока и наклон карточки участника за курсором
  document.addEventListener('pointermove', (e) => {
    if (off() || e.pointerType !== 'mouse') return;
    const sec = e.target.closest?.('section');
    if (sec) {
      const r = sec.getBoundingClientRect();
      sec.style.setProperty('--mx', e.clientX - r.left + 'px');
      sec.style.setProperty('--my', e.clientY - r.top + 'px');
    }
    const card = e.target.closest?.('.member-card');
    if (card) {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      card.style.setProperty('--ry', (x - .5) * 14 + 'deg');
      card.style.setProperty('--rx', (.5 - y) * 10 + 'deg');
      card.style.setProperty('--gx', x * 100 + '%');
      card.style.setProperty('--gy', y * 100 + '%');
    }
  }, { passive: true });

  document.addEventListener('pointerout', (e) => {
    const card = e.target.closest?.('.member-card');
    if (card && card !== e.relatedTarget?.closest?.('.member-card')) {
      ['--rx', '--ry', '--gx', '--gy'].forEach((p) => card.style.removeProperty(p));
    }
  }, { passive: true });

  // 2. волна от точки нажатия на кнопках
  document.addEventListener('pointerdown', (e) => {
    if (off()) return;
    const b = e.target.closest?.('button:not(:disabled), .avatar-pick');
    if (!b || b.matches('.member-card') || b.closest('.analytics-dial')) return;
    const r = b.getBoundingClientRect();
    const size = Math.max(r.width, r.height) * 2;
    const d = document.createElement('span');
    d.className = 'fx-ripple';
    d.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`;
    b.append(d);
    d.addEventListener('animationcancel', () => d.remove(), {once:true});
    setTimeout(() => d.remove(), 1000);
    d.addEventListener('animationend', () => d.remove(), { once: true });
  }, { passive: true });
})();
