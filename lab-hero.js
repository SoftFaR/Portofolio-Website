/* Opening artwork of the Lab: a full-width flow drawing that bends towards the pointer.
   It pauses off screen, in hidden tabs, during page transitions and for reduced motion. */
(() => {
  const canvas = document.querySelector('#lab-open-canvas');
  const ctx = canvas && canvas.getContext('2d', { alpha: false });
  if (!ctx) return;
  const section = canvas.closest('.lab-open');
  const redraw = document.querySelector('#lab-open-redraw');
  const toggle = document.querySelector('#lab-open-toggle');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const FRAME = 1000 / 30;
  const pointer = { x: 0, y: 0, pull: 0, inside: false };
  let width = 0;
  let height = 0;
  let seed = 41;
  let running = !reduce.matches;
  let visible = false;
  let paused = document.documentElement.classList.contains('ss-transition-entering');
  let raf = 0;
  let last = 0;
  let clock = 0;

  const draw = (fresh) => {
    if (!width) return;
    const small = width < 760;
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = fresh ? '#070E1B' : 'rgba(7,14,27,.2)';
    ctx.fillRect(0, 0, width, height);
    const t = clock * 0.00022;
    const cx = width * (small ? 0.7 : 0.71) + (pointer.x - width / 2) * 0.07 * pointer.pull;
    const cy = height * (small ? 0.84 : 0.52) + (pointer.y - height / 2) * 0.07 * pointer.pull;
    const paths = small ? 110 : 170;
    const steps = small ? 92 : 128;
    const stride = Math.max(2.2, Math.min(width, height * 1.5) * (small ? 0.0046 : 0.0036));
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < paths; i++) {
      const base = (i / paths) * Math.PI * 2;
      const band = i % 7;
      let x = cx + Math.cos(base) * (18 + band * 8);
      let y = cy + Math.sin(base) * (18 + band * 8);
      ctx.beginPath();
      ctx.moveTo(x, y);
      for (let s = 0; s < steps; s += 2) {
        let angle = base + Math.sin(s * 0.055 + t + seed + band) * 0.88 + Math.cos((x / width) * 11 - (y / height) * 7 + t) * 0.62;
        if (pointer.pull > 0.01) angle += Math.sin(Math.atan2(pointer.y - y, pointer.x - x) - angle) * 0.3 * pointer.pull;
        x += Math.cos(angle) * stride * 2;
        y += Math.sin(angle) * stride * 2;
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `hsla(${188 + band * 14 + Math.sin(t + i) * 12},88%,${56 + band * 2}%,${0.13 + (i % 5) * 0.05})`;
      ctx.lineWidth = i % 13 === 0 ? 2 : 1;
      ctx.stroke();
    }
    ctx.globalCompositeOperation = 'source-over';
  };
  const loop = (now) => {
    raf = requestAnimationFrame(loop);
    if (now - last < FRAME) return;
    clock += Math.min(60, now - last);
    last = now;
    pointer.pull += ((pointer.inside ? 1 : 0) - pointer.pull) * 0.09;
    draw(false);
  };
  const sync = () => {
    const go = running && visible && !paused && !document.hidden;
    if (go && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
    if (!go && raf) { cancelAnimationFrame(raf); raf = 0; }
  };
  const still = () => { if (!raf) draw(true); };
  const fit = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    if (!canvas.clientWidth || (canvas.clientWidth === width && canvas.clientHeight === height)) return;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw(true);
  };
  const reseed = () => { seed = Math.random() * 1000; draw(true); };
  const label = () => { toggle.textContent = running ? 'Pause' : 'Play'; };

  // The text sits above the drawing, so the whole section listens for the pointer.
  section.addEventListener('pointermove', (event) => {
    const box = canvas.getBoundingClientRect();
    pointer.x = event.clientX - box.left;
    pointer.y = event.clientY - box.top;
    pointer.inside = true;
    if (!raf && event.pointerType === 'mouse') { pointer.pull = 1; still(); }
  }, { passive: true });
  section.addEventListener('pointerleave', () => { pointer.inside = false; if (!raf) { pointer.pull = 0; still(); } });
  canvas.addEventListener('click', reseed);
  redraw.addEventListener('click', reseed);
  toggle.addEventListener('click', () => { running = !running; label(); sync(); });
  document.addEventListener('visibilitychange', sync);
  document.addEventListener('softspace:transition-start', () => { paused = true; sync(); });
  document.addEventListener('softspace:transition-end', () => { paused = false; sync(); });
  reduce.addEventListener('change', () => { if (reduce.matches) { running = false; label(); sync(); } });
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(canvas);
  new ResizeObserver(fit).observe(canvas);
  label();
  fit();
})();
