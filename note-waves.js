/* Small interactive version of the Lab's wave experiment, used inside one field note.
   It calculates one value per 4x4 pixel block, then lets the browser scale the picture up. */
(() => {
  const canvas = document.getElementById('note-waves');
  const ctx = canvas && canvas.getContext('2d', { alpha: false });
  if (!ctx) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const SCALE = 4;
  const MAX = 5;
  const buffer = document.createElement('canvas');
  const bctx = buffer.getContext('2d');
  let stones = [{ x: 0.32, y: 0.42 }, { x: 0.68, y: 0.6 }];
  let image = null;
  let raf = 0;
  let last = 0;
  let visible = false;

  const draw = (now) => {
    if (!image) return;
    const { width, height, data } = image;
    const time = now * 0.004;
    for (let y = 0, i = 0; y < height; y++) {
      for (let x = 0; x < width; x++, i += 4) {
        let sum = 0;
        for (const stone of stones) {
          const dx = x - stone.x * width;
          const dy = y - stone.y * height;
          sum += Math.sin(Math.sqrt(dx * dx + dy * dy) * 0.42 - time);
        }
        const level = (sum / stones.length + 1) / 2;
        const glow = level * level;
        data[i] = 7 + glow * 70;
        data[i + 1] = 13 + glow * 190;
        data[i + 2] = 24 + glow * 206;
        data[i + 3] = 255;
      }
    }
    bctx.putImageData(image, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(buffer, 0, 0, canvas.width, canvas.height);
  };

  const resize = () => {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    canvas.width = width;
    canvas.height = height;
    buffer.width = Math.ceil(width / SCALE);
    buffer.height = Math.ceil(height / SCALE);
    image = bctx.createImageData(buffer.width, buffer.height);
    draw(performance.now());
  };
  const tick = (now) => {
    raf = 0;
    if (!visible || document.hidden || reduce.matches) return;
    if (now - last > 32) { draw(now); last = now; }
    raf = requestAnimationFrame(tick);
  };
  const start = () => { if (!raf) raf = requestAnimationFrame(tick); };

  const drop = (x, y) => {
    stones = [...stones, { x, y }].slice(-MAX);
    if (reduce.matches) draw(performance.now());
  };
  canvas.addEventListener('click', (event) => {
    const box = canvas.getBoundingClientRect();
    drop((event.clientX - box.left) / box.width, (event.clientY - box.top) / box.height);
  });
  canvas.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    drop(0.1 + Math.random() * 0.8, 0.1 + Math.random() * 0.8);
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) start();
  }).observe(canvas);
  document.addEventListener('visibilitychange', start);
  reduce.addEventListener('change', start);
  new ResizeObserver(resize).observe(canvas);
  resize();
})();
