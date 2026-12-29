/* SoftSpace Lab — Cursor Studies and Type Drop.
   Same controller contract as lab-extras.js: activate, deactivate, resize, state. */
(() => {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const PAPER = '#F5F2EC';
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const t = (english, indonesian) => (document.documentElement.lang === 'id' ? indonesian : english);

  /** Canvas sizing, frame loop, pause button and page lifecycle shared by both studies. */
  const stage = (key, onState, scene) => {
    const canvas = document.querySelector(`#canvas-${key}`);
    const ctx = canvas && canvas.getContext('2d', { alpha: false });
    if (!ctx) return null;
    const toggle = document.querySelector(`#${key}-toggle`);
    const readout = document.querySelector(`#readout-${key}`);
    const view = { canvas, ctx, width: 0, height: 0 };
    let active = false;
    let running = !reduceMotion.matches;
    let paused = document.documentElement.classList.contains('ss-transition-entering');
    let raf = 0;
    let last = 0;

    const state = () => (running ? 'Running' : 'Paused');
    const say = (text) => { if (onState) onState(text); };
    const loop = (now) => {
      raf = 0;
      if (!active || !running || paused || document.hidden) return;
      const elapsed = last ? Math.min(34, now - last) : 16;
      last = now;
      scene.step(view, elapsed, now);
      scene.draw(view, now);
      raf = requestAnimationFrame(loop);
    };
    const sync = () => {
      if (active && running && !paused && !document.hidden) { if (!raf) { last = 0; raf = requestAnimationFrame(loop); } }
      else if (raf) { cancelAnimationFrame(raf); raf = 0; }
    };
    /** Draws one frame when the loop is not running, so paused scenes still respond. */
    view.refresh = () => { if (!raf && view.width) scene.draw(view, performance.now()); };
    view.isRunning = () => running;
    view.readout = (text) => { if (readout && readout.textContent !== text) readout.textContent = text; };
    view.point = (event) => {
      const box = canvas.getBoundingClientRect();
      return { x: event.clientX - box.left, y: event.clientY - box.top };
    };
    const fit = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      if (!width || !height || (width === view.width && height === view.height && ratio === view.ratio)) return;
      const before = { width: view.width, height: view.height };
      Object.assign(view, { width, height, ratio });
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      scene.resize(view, before);
      view.refresh();
    };
    const updateToggle = () => {
      if (!toggle) return;
      toggle.textContent = running ? 'Pause' : 'Resume';
      toggle.setAttribute('aria-pressed', String(!running));
    };
    if (toggle) toggle.addEventListener('click', () => {
      running = !running;
      updateToggle(); sync(); view.refresh(); say(state());
    });
    new ResizeObserver(fit).observe(canvas);
    document.addEventListener('visibilitychange', sync);
    document.addEventListener('softspace:transition-start', () => { paused = true; sync(); });
    document.addEventListener('softspace:transition-end', () => { paused = false; sync(); });
    document.addEventListener('softspace:language-change', view.refresh);
    scene.bind(view, say);
    updateToggle();
    return {
      activate() { active = true; fit(); if (scene.enter) scene.enter(view); sync(); view.refresh(); say(state()); },
      deactivate() { active = false; sync(); },
      resize: fit,
      state
    };
  };

  // ---------------------------------------------------------------- Cursor Studies
  const cursorScene = () => {
    const LILAC = '#E6DFF2';
    const NIGHT = '#0B1A2B';
    const LENGTH = 168;
    const TICK = 8;         // ms; fixed, so the drawing looks the same at any frame rate
    const STRANDS = 9;
    const target = { x: 0, y: 0 };
    const lead = { x: 0, y: 0 };
    let clock = 0;          // advances only while the scene steps
    let carry = 0;
    let nib = 6;            // current width of the ink stroke
    let lastInput = -Infinity;
    let inside = false;
    let drawn = 0;          // progress of the handwriting demo in Ink, 0 to 1
    let written = false;    // the visitor has drawn something
    let mode = 'ribbon';
    let softness = 0.55;
    let path = [];
    let rings = [];
    let polarity = 1;
    let wipe = true;

    /** Where the study moves by itself, so it explains itself before anyone touches it. */
    const wander = (view, at) => ({
      x: view.width * (0.5 + Math.sin(at * 0.0013) * 0.34),
      y: view.height * (0.5 + Math.sin(at * 0.0021 + 0.7) * 0.3)
    });
    const handwriting = (view, u) => {
      const turn = u * Math.PI * 14 - Math.PI / 2;
      const size = Math.min(view.width * 0.075, view.height * 0.2);
      return { x: view.width * (0.16 + u * 0.66) + Math.cos(turn) * size * 0.8, y: view.height * 0.52 + Math.sin(turn) * size * (1 + Math.sin(u * 9) * 0.35) };
    };
    const restart = (view) => {
      clock = 0; carry = 0; nib = 6; drawn = 0; written = false; wipe = true; rings = []; lastInput = -Infinity;
      // The ribbon starts at full length instead of growing out of a dot.
      path = Array.from({ length: LENGTH }, (_, i) => wander(view, -i * TICK));
      Object.assign(lead, mode === 'ink' ? handwriting(view, 0) : path[0]);
      Object.assign(target, lead);
    };
    const chooseMode = (next, view) => {
      mode = next;
      document.querySelectorAll('[data-cursor-mode]').forEach((button) => {
        const on = button.dataset.cursorMode === mode;
        button.setAttribute('aria-pressed', String(on));
        button.classList.toggle('is-active', on);
      });
      restart(view);
      view.refresh();
    };
    const blot = (ctx, x, y, radius) => {
      // Overlapping soft discs read as ink soaking into paper.
      ctx.fillStyle = 'rgba(30,39,56,.16)';
      for (let i = 0; i < 9; i++) {
        const angle = Math.random() * Math.PI * 2;
        const far = Math.random() * radius * 0.55;
        ctx.beginPath();
        ctx.arc(x + Math.cos(angle) * far, y + Math.sin(angle) * far, radius * (0.35 + Math.random() * 0.6), 0, Math.PI * 2);
        ctx.fill();
      }
    };
    const inkStroke = (ctx, from, to) => {
      const speed = Math.hypot(to.x - from.x, to.y - from.y);
      // The width eases towards its new value: a brush does not change size in one jump.
      nib += (clamp(17 - speed * 1.4, 2.2, 17) - nib) * 0.12;
      ctx.strokeStyle = '#1E2738';
      ctx.lineCap = 'round';
      ctx.lineWidth = nib;
      ctx.beginPath(); ctx.moveTo(from.x, from.y); ctx.lineTo(to.x, to.y); ctx.stroke();
      return speed;
    };

    const tick = (view, now) => {
      const elapsed = TICK;
      clock += elapsed;
      const quiet = now - lastInput;
      const demo = !inside && quiet > 900;
      const from = { x: lead.x, y: lead.y };
      const follow = 1 - Math.pow(0.06 + softness * 0.86, elapsed / 16);

      if (mode === 'ink') {
        if (wipe) return;
        if (demo && !written) {
          if (drawn >= 1) return;
          // Uneven pace on purpose: it shows both the heavy and the thin stroke.
          drawn = Math.min(1, drawn + (elapsed / 5200) * (1 + Math.sin(drawn * Math.PI * 28) * 0.55));
          Object.assign(lead, handwriting(view, drawn));
          inkStroke(view.ctx, from, lead);
          return;
        }
        if (demo) return;
        lead.x += (target.x - lead.x) * follow;
        lead.y += (target.y - lead.y) * follow;
        const speed = inkStroke(view.ctx, from, lead);
        if (speed < 0.4 && quiet < 1200 && Math.random() < 0.025) blot(view.ctx, lead.x, lead.y, 8 + Math.random() * 8);
        return;
      }

      let goal = target;
      if (demo) goal = wander(view, clock);
      else if (quiet > 260 && mode === 'ribbon') {
        // A resting pointer is circled, so the ribbon never collapses into a dot.
        const reach = Math.min(1, (quiet - 260) / 700) * Math.min(view.width, view.height) * 0.17;
        goal = { x: target.x + Math.cos(now * 0.0042) * reach, y: target.y + Math.sin(now * 0.0042) * reach * 0.8 };
      }
      lead.x += (goal.x - lead.x) * follow;
      lead.y += (goal.y - lead.y) * follow;
      path.unshift({ x: lead.x, y: lead.y });
      path.length = Math.min(path.length, LENGTH);
      rings = rings.filter((ring) => now - ring.start < 900);
    };
    const step = (view, elapsed, now) => {
      carry += elapsed;
      while (carry >= TICK) { carry -= TICK; tick(view, now - carry); }
    };

    const drawRibbon = ({ ctx, width, height }, now) => {
      ctx.fillStyle = LILAC;
      ctx.fillRect(0, 0, width, height);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      const body = Math.min(width, height) * 0.085;
      for (let k = 0; k < STRANDS; k++) {
        const side = (k / (STRANDS - 1)) * 2 - 1;
        const mix = k / (STRANDS - 1);
        ctx.strokeStyle = `rgb(${Math.round(74 + mix * 162)},${Math.round(44 + mix * 52)},${Math.round(158 - mix * 74)})`;
        ctx.lineWidth = 2.4 + (1 - Math.abs(side)) * 2.2;
        ctx.beginPath();
        for (let i = 1; i < path.length - 1; i += 2) {
          // A wide baseline keeps the edge smooth when the pointer moves in small jumps.
          const ahead = path[Math.max(0, i - 10)];
          const behind = path[Math.min(path.length - 1, i + 10)];
          const dx = ahead.x - behind.x;
          const dy = ahead.y - behind.y;
          const length = Math.hypot(dx, dy) || 1;
          const along = i / (path.length - 1);
          // The strands cross over each other, which reads as cloth turning.
          const spread = Math.sin(along * Math.PI) ** 0.6 * body * Math.cos(along * 7 - now * 0.0016) * side;
          const x = path[i].x - (dy / length) * spread;
          const y = path[i].y + (dx / length) * spread;
          if (i === 1) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.fillStyle = '#2B1B5A';
      ctx.beginPath(); ctx.arc(path[0].x, path[0].y, 6, 0, Math.PI * 2); ctx.fill();
    };
    const drawCompass = ({ ctx, width, height }) => {
      ctx.fillStyle = NIGHT;
      ctx.fillRect(0, 0, width, height);
      ctx.lineCap = 'round';
      const gap = 30;
      for (let y = gap / 2; y < height; y += gap) {
        for (let x = (width % gap) / 2; x < width; x += gap) {
          const dx = lead.x - x;
          const dy = lead.y - y;
          const pull = Math.max(0, 1 - Math.hypot(dx, dy) / 340);
          // Polarity turns the needles from pointing at the cursor to circling it.
          const angle = Math.atan2(dy, dx) + (polarity < 0 ? Math.PI / 2 : 0);
          const half = 3 + pull * 11;
          ctx.strokeStyle = pull > 0.55 ? `rgba(255,206,110,${0.4 + pull * 0.6})` : `rgba(168,190,214,${0.3 + pull * 0.6})`;
          ctx.lineWidth = 1.2 + pull * 1.8;
          ctx.beginPath();
          ctx.moveTo(x - Math.cos(angle) * half, y - Math.sin(angle) * half);
          ctx.lineTo(x + Math.cos(angle) * half, y + Math.sin(angle) * half);
          ctx.stroke();
        }
      }
    };
    const draw = (view, now) => {
      const { ctx } = view;
      if (mode === 'ink') {
        if (wipe) {
          ctx.fillStyle = PAPER;
          ctx.fillRect(0, 0, view.width, view.height);
          wipe = false;
          // Paused or reduced motion: show the finished handwriting instead of an empty page.
          if (!view.isRunning() && !written) while (drawn < 1) step(view, 16, performance.now());
        }
        view.readout(t('Slow is heavy, fast is thin', 'Pelan jadi tebal, cepat jadi tipis'));
        return;
      }
      wipe = false;
      if (mode === 'ribbon') {
        drawRibbon(view, now);
        view.readout(t(`${STRANDS} strands`, `${STRANDS} helai`));
      } else {
        drawCompass(view);
        view.readout(polarity > 0 ? t('Pointing inwards', 'Mengarah ke dalam') : t('Circling', 'Melingkar'));
      }
      rings.forEach((ring) => {
        const age = clamp((now - ring.start) / 900, 0, 1);
        ctx.strokeStyle = mode === 'ribbon' ? `rgba(74,44,158,${(1 - age) * 0.7})` : `rgba(255,226,170,${(1 - age) * 0.8})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(ring.x, ring.y, 12 + age * 130, 0, Math.PI * 2); ctx.stroke();
      });
    };

    return {
      step,
      draw,
      resize: restart,
      bind(view, say) {
        const move = (event) => {
          Object.assign(target, view.point(event));
          if (mode === 'ink' && !inside) {
            // Start a new stroke at the pointer; the demo makes room for the visitor's own writing.
            if (!written) { view.ctx.fillStyle = PAPER; view.ctx.fillRect(0, 0, view.width, view.height); wipe = false; }
            written = true;
            Object.assign(lead, target);
          }
          inside = true;
          lastInput = performance.now();
          // Paused or reduced motion: answer the pointer directly, without a running animation.
          if (!view.isRunning()) { step(view, 200, lastInput); view.refresh(); }
        };
        view.canvas.addEventListener('pointermove', move, { passive: true });
        view.canvas.addEventListener('pointerleave', () => { inside = false; lastInput = performance.now(); });
        view.canvas.addEventListener('pointerup', (event) => { if (event.pointerType === 'touch') { inside = false; lastInput = performance.now(); } });
        view.canvas.addEventListener('pointerdown', (event) => {
          move(event);
          if (mode === 'compass') polarity *= -1;
          if (mode === 'ink') blot(view.ctx, target.x, target.y, 26);
          else rings.push({ x: target.x, y: target.y, start: performance.now() });
          view.refresh();
        });
        document.querySelectorAll('[data-cursor-mode]').forEach((button) => {
          button.addEventListener('click', () => { chooseMode(button.dataset.cursorMode, view); });
        });
        const slider = document.querySelector('#cursor-soft');
        const output = document.querySelector('#cursor-soft-o');
        slider.addEventListener('input', () => {
          softness = Number(slider.value) / 100;
          output.value = `${slider.value}%`;
        });
        document.querySelector('#cursor-reset').addEventListener('click', () => {
          polarity = 1;
          restart(view);
          // Clear means an empty page in Ink, ready to write on.
          if (mode === 'ink') written = true;
          view.refresh(); say('Reset');
        });
      }
    };
  };

  // --------------------------------------------------------------------- Type Drop
  /* A small rigid-body solver: every letter is an oriented box. Overlaps are found with the
     separating axis test and resolved with impulses, then positions are nudged apart. */
  const dropScene = () => {
    const MAX = 36;
    const COLORS = ['#1E2738', '#1E2738', '#3566CC', '#1E2738', '#E2553D'];
    const queue = [];
    let bodies = [];
    let gravity = 0.6;
    let size = 90;
    let held = null;
    let nextDrop = 0;
    let dropped = 0;
    let touched = false;

    const cross = (ax, ay, bx, by) => ax * by - ay * bx;
    const axesOf = (b) => { const c = Math.cos(b.angle); const s = Math.sin(b.angle); return [[c, s], [-s, c]]; };
    const corners = (b) => {
      const [[cx, sx], [cy, sy]] = axesOf(b);
      return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [b.x + cx * b.hw * i + cy * b.hh * j, b.y + sx * b.hw * i + sy * b.hh * j]);
    };
    const contains = (b, x, y, slack = 0) => {
      const [u, v] = axesOf(b);
      const dx = x - b.x;
      const dy = y - b.y;
      return Math.abs(dx * u[0] + dy * u[1]) <= b.hw + slack && Math.abs(dx * v[0] + dy * v[1]) <= b.hh + slack;
    };
    const separate = (a, b) => {
      let depth = Infinity;
      let normal = null;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const ua = axesOf(a);
      const ub = axesOf(b);
      for (const [nx, ny] of [...ua, ...ub]) {
        const reach = (box, axes) => box.hw * Math.abs(axes[0][0] * nx + axes[0][1] * ny) + box.hh * Math.abs(axes[1][0] * nx + axes[1][1] * ny);
        const along = dx * nx + dy * ny;
        const overlap = reach(a, ua) + reach(b, ub) - Math.abs(along);
        if (overlap <= 0) return null;
        if (overlap < depth) { depth = overlap; normal = along < 0 ? [-nx, -ny] : [nx, ny]; }
      }
      const points = [...corners(b).filter(([x, y]) => contains(a, x, y, 0.5)), ...corners(a).filter(([x, y]) => contains(b, x, y, 0.5))];
      return { a, b, normal, depth, points: points.length ? points : [[(a.x + b.x) / 2, (a.y + b.y) / 2]] };
    };
    /** b may be null for a wall or the floor. */
    const push = ({ a, b, normal: [nx, ny], points }, bounce) => {
      points.forEach(([x, y]) => {
        const rax = x - a.x; const ray = y - a.y;
        const rbx = b ? x - b.x : 0; const rby = b ? y - b.y : 0;
        const relative = () => [
          (b ? b.vx - b.spin * rby : 0) - (a.vx - a.spin * ray),
          (b ? b.vy + b.spin * rbx : 0) - (a.vy + a.spin * rax)
        ];
        const apply = (jx, jy) => {
          a.vx -= jx * a.inv; a.vy -= jy * a.inv; a.spin -= cross(rax, ray, jx, jy) * a.invI;
          if (b) { b.vx += jx * b.inv; b.vy += jy * b.inv; b.spin += cross(rbx, rby, jx, jy) * b.invI; }
        };
        const mass = (ux, uy) => a.inv + (b ? b.inv : 0) + cross(rax, ray, ux, uy) ** 2 * a.invI + (b ? cross(rbx, rby, ux, uy) ** 2 * b.invI : 0);
        let [vx, vy] = relative();
        const closing = vx * nx + vy * ny;
        if (closing >= 0) return;
        const jn = (-(1 + (closing < -90 ? bounce : 0)) * closing) / mass(nx, ny) / points.length;
        apply(jn * nx, jn * ny);
        [vx, vy] = relative();
        const slide = vx * -ny + vy * nx;
        const jt = clamp(-slide / mass(-ny, nx) / points.length, -jn * 0.5, jn * 0.5);
        apply(jt * -ny, jt * nx);
      });
    };

    const spawn = (view, char) => {
      const { ctx } = view;
      ctx.font = `600 ${size}px "Space Grotesk", Arial, sans-serif`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      const box = ctx.measureText(char);
      const w = Math.max(8, box.actualBoundingBoxLeft + box.actualBoundingBoxRight);
      const h = Math.max(8, box.actualBoundingBoxAscent + box.actualBoundingBoxDescent);
      const mass = (w * h) / 4000;
      const lane = clamp(view.width * (0.16 + ((dropped * 0.13) % 0.68)), w, view.width - w);
      dropped++;
      bodies.push({
        char, size, hw: w / 2, hh: h / 2,
        ox: box.actualBoundingBoxLeft - w / 2, oy: box.actualBoundingBoxAscent - h / 2,
        x: lane, y: -h, angle: (Math.random() - 0.5) * 0.5, vx: (Math.random() - 0.5) * 60, vy: 40, spin: (Math.random() - 0.5) * 1.6,
        inv: 1 / mass, invI: 12 / (mass * (w * w + h * h)), color: COLORS[dropped % COLORS.length]
      });
      if (bodies.length > MAX) bodies.shift();
    };
    const add = (text) => {
      const letters = [...text].filter((char) => char.trim());
      queue.push(...letters.slice(0, MAX));
    };

    const solve = (view, dt) => {
      const { width, height } = view;
      bodies.forEach((b) => {
        b.vy += gravity * 2400 * dt;
        if (held && held.body === b) {
          // A strong spring pulls the grabbed point to the pointer; letting go keeps the speed.
          const c = Math.cos(b.angle); const s = Math.sin(b.angle);
          const gx = c * held.lx - s * held.ly; const gy = s * held.lx + c * held.ly;
          b.vx += ((held.x - b.x - gx) * 16 - b.vx) * 0.5;
          b.vy += ((held.y - b.y - gy) * 16 - b.vy) * 0.5;
          b.spin *= 0.9;
        }
        const speed = Math.hypot(b.vx, b.vy);
        if (speed > 2400) { b.vx *= 2400 / speed; b.vy *= 2400 / speed; }
        b.spin = clamp(b.spin, -14, 14);
      });
      const contacts = [];
      bodies.forEach((a, i) => {
        const points = corners(a);
        [[[0, 1], ([, y]) => y - height], [[-1, 0], ([x]) => -x], [[1, 0], ([x]) => x - width]].forEach(([normal, depthOf]) => {
          const hit = points.filter((p) => depthOf(p) > 0);
          if (hit.length) contacts.push({ a, b: null, normal, depth: Math.max(...hit.map(depthOf)), points: hit });
        });
        for (let k = i + 1; k < bodies.length; k++) {
          const b = bodies[k];
          const reach = Math.hypot(a.hw, a.hh) + Math.hypot(b.hw, b.hh);
          if ((a.x - b.x) ** 2 + (a.y - b.y) ** 2 > reach * reach) continue;
          const contact = separate(a, b);
          if (contact) contacts.push(contact);
        }
      });
      for (let pass = 0; pass < 8; pass++) contacts.forEach((contact) => push(contact, pass ? 0 : 0.28));
      bodies.forEach((b) => { b.x += b.vx * dt; b.y += b.vy * dt; b.angle += b.spin * dt; b.vx *= 0.999; b.spin *= 0.995; });
      contacts.forEach(({ a, b, normal: [nx, ny], depth }) => {
        const share = Math.max(0, depth - 0.6) * (b ? 0.35 : 0.8) / (a.inv + (b ? b.inv : 0));
        a.x -= nx * share * a.inv; a.y -= ny * share * a.inv;
        if (b) { b.x += nx * share * b.inv; b.y += ny * share * b.inv; }
      });
    };

    const draw = (view) => {
      const { ctx, width, height } = view;
      ctx.fillStyle = PAPER;
      ctx.fillRect(0, 0, width, height);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      bodies.forEach((b) => {
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.angle);
        ctx.font = `600 ${b.size}px "Space Grotesk", Arial, sans-serif`;
        ctx.fillStyle = b.color;
        ctx.fillText(b.char, b.ox, b.oy);
        ctx.restore();
      });
      if (!bodies.length && !queue.length) {
        ctx.fillStyle = '#3C4457';
        ctx.textAlign = 'center';
        ctx.font = '500 18px "Space Grotesk", sans-serif';
        ctx.fillText(t('Type something to drop it here', 'Ketik sesuatu untuk menjatuhkannya di sini'), width / 2, height / 2);
      }
      view.readout(t(`${bodies.length} letters`, `${bodies.length} huruf`));
    };
    /** Runs the solver ahead of time, so a paused scene shows a settled pile instead of nothing. */
    const settle = (view) => {
      while (queue.length) { spawn(view, queue.shift()); for (let i = 0; i < 24; i++) solve(view, 1 / 120); }
      for (let i = 0; i < 240; i++) solve(view, 1 / 120);
      view.refresh();
    };

    return {
      draw,
      step(view, elapsed, now) {
        if (queue.length && now > nextDrop) { spawn(view, queue.shift()); nextDrop = now + 130; }
        const dt = elapsed / 1000 / 2;
        solve(view, dt); solve(view, dt);
      },
      resize(view, before) {
        size = clamp(view.width * 0.13, 46, 118);
        bodies.forEach((b) => {
          b.x = clamp((b.x * view.width) / (before.width || view.width), b.hw, view.width - b.hw);
          b.y = Math.min(b.y, view.height - b.hh);
        });
      },
      enter(view) {
        if (touched) return;
        touched = true;
        add('SOFTSPACE');
        if (!view.isRunning()) settle(view);
      },
      bind(view, say) {
        const { canvas } = view;
        const input = document.querySelector('#typedrop-text');
        const drop = (text) => { add(text); if (!view.isRunning()) settle(view); };
        const pick = (point) => [...bodies].reverse().find((b) => contains(b, point.x, point.y, 8));
        canvas.addEventListener('pointerdown', (event) => {
          const point = view.point(event);
          const body = pick(point);
          if (!body) return;
          const c = Math.cos(body.angle); const s = Math.sin(body.angle);
          const dx = point.x - body.x; const dy = point.y - body.y;
          held = { body, x: point.x, y: point.y, lx: c * dx + s * dy, ly: -s * dx + c * dy };
          try { canvas.setPointerCapture(event.pointerId); } catch (_) { /* Synthetic events have no active pointer. */ }
        });
        canvas.addEventListener('pointermove', (event) => {
          if (held) Object.assign(held, view.point(event));
        }, { passive: true });
        ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((name) => canvas.addEventListener(name, () => { held = null; }));
        // Swiping over empty space still scrolls the page; only a grabbed letter holds the gesture.
        canvas.addEventListener('touchstart', (event) => {
          if (pick(view.point(event.touches[0]))) event.preventDefault();
        }, { passive: false });
        const shake = () => {
          bodies.forEach((b) => { b.vx += (Math.random() - 0.5) * 900; b.vy -= 300 + Math.random() * 700; b.spin += (Math.random() - 0.5) * 10; });
          if (!view.isRunning()) settle(view);
        };
        document.querySelector('#typedrop-form').addEventListener('submit', (event) => {
          event.preventDefault();
          if (!input.value.trim()) { input.focus(); return; }
          drop(input.value);
          input.value = '';
        });
        document.querySelector('#typedrop-shake').addEventListener('click', shake);
        document.querySelector('#typedrop-clear').addEventListener('click', () => { bodies = []; queue.length = 0; held = null; view.refresh(); say('Reset'); });
        const slider = document.querySelector('#typedrop-gravity');
        const output = document.querySelector('#typedrop-gravity-o');
        slider.addEventListener('input', () => { gravity = Number(slider.value) / 100; output.value = `${slider.value}%`; });
        canvas.closest('.wb-panel').addEventListener('keydown', (event) => {
          if (event.ctrlKey || event.metaKey || event.altKey) return;
          if (event.key === 'Enter') { event.preventDefault(); shake(); }
          else if ([...event.key].length === 1 && event.key.trim()) { event.preventDefault(); drop(event.key); }
        });
      }
    };
  };

  const SCENES = { cursor: cursorScene, typedrop: dropScene };
  window.SoftSpaceLabStudies = {
    has: (key) => key in SCENES,
    create: (key, onState) => stage(key, onState, SCENES[key]())
  };
})();
