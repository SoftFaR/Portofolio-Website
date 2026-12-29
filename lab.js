/* Lab workbench: tabs, deep links, keyboard control and image export, plus the first three experiments:
   Swarm (Canvas 2D), Sound Grid (Web Audio) and Code Playground (sandboxed iframe). */
(() => {
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const gsap = window.gsap;
  const canAnimate = () => Boolean(gsap) && !reduce.matches;

  const topStatus = $('#wb-status-text');
  const metaState = $('#wb-state');
  const setState = (text) => {
    if (topStatus) topStatus.textContent = text;
    if (metaState) metaState.textContent = text;
  };

  // ---------------------------------------------------------------- Swarm
  const initSwarm = (onState) => {
    const canvas = $('#swarm-canvas');
    if (!canvas) return null;
    const ctx = canvas.getContext('2d');
    const countEl = $('#sw-count');
    const speedEl = $('#sw-speed');
    const countOut = $('#sw-count-o');
    const speedOut = $('#sw-speed-o');
    const playBtn = $('#sw-play');
    const resetBtn = $('#sw-reset');
    const readout = $('#sw-boids');
    const presetBtns = $$('[data-swarm-preset]');
    const PRESETS = {
      calm: { count: 60, speed: 2 },
      dense: { count: 160, speed: 3 },
      dynamic: { count: 110, speed: 5.5 }
    };
    const RANGE = 58;
    const APART = 22;
    const POINTER_RADIUS = 200;
    const RIPPLE_LIFE = 950;
    const MAX_RIPPLES = 3;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let boids = [];
    let pointer = null;
    let ripples = [];
    let running = !reduce.matches;
    let visible = false;
    let active = false;
    let transitionPaused = document.documentElement.classList.contains('ss-transition-entering');
    let raf = 0;

    const makeBoid = () => {
      const angle = Math.random() * Math.PI * 2;
      return {
        x: Math.random() * Math.max(1, w),
        y: Math.random() * Math.max(1, h),
        vx: Math.cos(angle) * 1.6,
        vy: Math.sin(angle) * 1.6,
        z: 0.5 + Math.random() * 0.5
      };
    };

    const fit = () => {
      const target = Number(countEl.value);
      while (boids.length < target) boids.push(makeBoid());
      if (boids.length > target) boids.length = target;
      if (readout) readout.textContent = `${boids.length} boids`;
    };

    const size = () => {
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextW = canvas.clientWidth;
      const nextH = canvas.clientHeight;
      if (!nextW || !nextH) return;
      if (nextW === w && nextH === h && nextDpr === dpr) return;
      w = nextW;
      h = nextH;
      dpr = nextDpr;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      boids.forEach((b) => {
        b.x = ((b.x % w) + w) % w;
        b.y = ((b.y % h) + h) % h;
      });
      ctx.fillStyle = '#0D201A';
      ctx.fillRect(0, 0, w, h);
    };

    const paint = (clear) => {
      if (!w || !h) return;
      if (clear) {
        ctx.fillStyle = '#0D201A';
        ctx.fillRect(0, 0, w, h);
      } else {
        ctx.fillStyle = 'rgba(13,32,26,0.24)';
        ctx.fillRect(0, 0, w, h);
      }
      ctx.lineCap = 'round';
      for (let i = 0; i < boids.length; i++) {
        const b = boids[i];
        const speed = Math.hypot(b.vx, b.vy) || 1;
        const near = pointer ? Math.max(0, 1 - Math.hypot(pointer.x - b.x, pointer.y - b.y) / 170) : 0;
        let hot = near > 0.1;
        let rippleHeat = 0;
        for (let k = 0; k < ripples.length; k++) {
          const ripple = ripples[k];
          const age = performance.now() - ripple.start;
          if (age < 0 || age > RIPPLE_LIFE) continue;
          const radius = (age / RIPPLE_LIFE) * ripple.max;
          const band = Math.abs(Math.hypot(b.x - ripple.x, b.y - ripple.y) - radius);
          if (band < 34) {
            rippleHeat = Math.max(rippleHeat, 1 - band / 34);
            hot = true;
          }
        }
        ctx.globalAlpha = Math.min(1, 0.3 + b.z * 0.62 + near * 0.2);
        ctx.strokeStyle = hot ? 'rgba(255,150,92,1)' : 'rgba(244,232,196,1)';
        ctx.lineWidth = 1.1 + b.z * 1.6 + rippleHeat * 0.6;
        const length = Math.min(14, 5 + speed * 1.8);
        const nx = b.vx / speed;
        const ny = b.vy / speed;
        ctx.beginPath();
        ctx.moveTo(b.x - nx * length, b.y - ny * length);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
        if (b.z > 0.84) {
          ctx.globalAlpha = 0.5 + near * 0.4;
          ctx.fillStyle = hot ? 'rgba(255,150,92,1)' : 'rgba(255,250,232,1)';
          ctx.beginPath();
          ctx.arc(b.x, b.y, 0.9, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (let k = 0; k < ripples.length; k++) {
        const ripple = ripples[k];
        const age = performance.now() - ripple.start;
        if (age < 0 || age > RIPPLE_LIFE) continue;
        const t = age / RIPPLE_LIFE;
        ctx.globalAlpha = (1 - t) * 0.45;
        ctx.strokeStyle = 'rgba(255,150,92,1)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, t * ripple.max, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (pointer) {
        ctx.globalAlpha = 0.5;
        ctx.strokeStyle = 'rgba(255,150,92,1)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 20, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 0.85;
        ctx.fillStyle = 'rgba(255,150,92,1)';
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const step = (now) => {
      const maxSpeed = Number(speedEl.value);
      for (let i = 0; i < boids.length; i++) {
        const b = boids[i];
        let ax = 0;
        let ay = 0;
        let cx = 0;
        let cy = 0;
        let avx = 0;
        let avy = 0;
        let neighbours = 0;

        for (let j = 0; j < boids.length; j++) {
          if (j === i) continue;
          const o = boids[j];
          const dx = o.x - b.x;
          const dy = o.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 > RANGE * RANGE) continue;
          neighbours++;
          cx += o.x;
          cy += o.y;
          avx += o.vx;
          avy += o.vy;
          if (d2 < APART * APART && d2 > 0.01) {
            ax -= (dx / d2) * 44;
            ay -= (dy / d2) * 44;
          }
        }

        if (neighbours) {
          ax += (cx / neighbours - b.x) * 0.004 + (avx / neighbours - b.vx) * 0.05;
          ay += (cy / neighbours - b.y) * 0.004 + (avy / neighbours - b.vy) * 0.05;
        }

        if (pointer) {
          const dx = pointer.x - b.x;
          const dy = pointer.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < POINTER_RADIUS && d > 1) {
            ax += (dx / d) * 0.14;
            ay += (dy / d) * 0.14;
          }
        }

        for (let k = 0; k < ripples.length; k++) {
          const ripple = ripples[k];
          const age = now - ripple.start;
          if (age < 0 || age > RIPPLE_LIFE) continue;
          const radius = (age / RIPPLE_LIFE) * ripple.max;
          const dx = b.x - ripple.x;
          const dy = b.y - ripple.y;
          const d = Math.hypot(dx, dy) || 1;
          const band = Math.abs(d - radius);
          if (band < 40) {
            const force = (1 - band / 40) * (1 - age / RIPPLE_LIFE);
            ax += (dx / d) * force * 0.9;
            ay += (dy / d) * force * 0.9;
          }
        }

        b.vx += ax;
        b.vy += ay;
        const speed = Math.hypot(b.vx, b.vy) || 1;
        const limited = Math.max(0.6, Math.min(speed, maxSpeed));
        b.vx = (b.vx / speed) * limited;
        b.vy = (b.vy / speed) * limited;
        b.x = ((b.x + b.vx) % w + w) % w;
        b.y = ((b.y + b.vy) % h + h) % h;
      }

      for (let k = ripples.length - 1; k >= 0; k--) {
        if (now - ripples[k].start > RIPPLE_LIFE) ripples.splice(k, 1);
      }
    };

    const loop = (now) => {
      step(now);
      paint(false);
      raf = requestAnimationFrame(loop);
    };

    const sync = () => {
      const go = running && active && visible && !transitionPaused && !document.hidden;
      if (go && !raf) raf = requestAnimationFrame(loop);
      if (!go && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const localPoint = (event) => {
      const rect = canvas.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };

    const onMove = (event) => {
      if (transitionPaused) return;
      pointer = localPoint(event);
      if (!raf) paint(true);
    };

    const onDown = (event) => {
      if (transitionPaused) return;
      pointer = localPoint(event);
      ripples.push({
        x: pointer.x,
        y: pointer.y,
        start: performance.now(),
        max: Math.min(240, Math.max(w, h) * 0.7)
      });
      if (ripples.length > MAX_RIPPLES) ripples.shift();
      if (!raf) paint(true);
    };

    const onLeave = () => {
      if (transitionPaused) return;
      pointer = null;
      if (!raf) paint(true);
    };

    canvas.addEventListener('pointermove', onMove, { passive: true });
    canvas.addEventListener('pointerdown', onDown, { passive: true });
    canvas.addEventListener('pointerleave', onLeave, { passive: true });
    canvas.addEventListener('pointerup', onLeave, { passive: true });
    canvas.addEventListener('pointercancel', onLeave, { passive: true });

    const updatePlay = () => {
      const label = playBtn.querySelector('span');
      const icon = playBtn.querySelector('i');
      if (label) label.textContent = running ? 'Pause' : 'Play';
      if (icon) icon.className = 'fa-solid ' + (running ? 'fa-pause' : 'fa-play');
      if (onState) onState(running ? 'Running' : 'Paused');
    };

    const clearPresets = () => presetBtns.forEach((btn) => btn.setAttribute('aria-pressed', 'false'));

    countEl.addEventListener('input', () => {
      countOut.textContent = countEl.value;
      fit();
      if (!raf) paint(true);
    });
    speedEl.addEventListener('input', () => {
      speedOut.textContent = speedEl.value;
      clearPresets();
    });
    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const preset = PRESETS[btn.dataset.swarmPreset];
        if (!preset) return;
        countEl.value = String(preset.count);
        speedEl.value = String(preset.speed);
        countOut.textContent = countEl.value;
        speedOut.textContent = speedEl.value;
        presetBtns.forEach((item) => item.setAttribute('aria-pressed', String(item === btn)));
        fit();
        if (!raf) paint(true);
      });
    });
    playBtn.addEventListener('click', () => {
      running = !running;
      updatePlay();
      sync();
      if (!running) paint(true);
    });
    resetBtn.addEventListener('click', () => {
      boids = [];
      ripples = [];
      pointer = null;
      fit();
      paint(true);
    });

    document.addEventListener('visibilitychange', sync);
    document.addEventListener('softspace:transition-start', () => { transitionPaused = true; sync(); });
    document.addEventListener('softspace:transition-end', () => { transitionPaused = false; sync(); });
    reduce.addEventListener('change', () => {
      if (reduce.matches) {
        running = false;
        updatePlay();
        sync();
        paint(true);
      }
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
      }, { rootMargin: '80px' }).observe(canvas);
    } else {
      visible = true;
    }
    if ('ResizeObserver' in window) {
      new ResizeObserver(() => {
        size();
        if (!raf) paint(true);
      }).observe(canvas);
    }

    updatePlay();
    size();
    fit();
    paint(true);

    return {
      activate: () => {
        active = true;
        size();
        sync();
        if (!raf) paint(true);
        if (onState) onState(running ? 'Running' : 'Paused');
      },
      deactivate: () => {
        active = false;
        pointer = null;
        sync();
      },
      resize: () => {
        size();
        if (!raf) paint(true);
      },
      state: () => (running ? 'Running' : 'Paused')
    };
  };

  // ------------------------------------------------------------ Sound Grid
  const initSound = (onState) => {
    const seq = $('#seq');
    if (!seq) return null;
    const NOTES = [
      { name: 'C5', f: 523.25 },
      { name: 'A4', f: 440 },
      { name: 'G4', f: 392 },
      { name: 'E4', f: 329.63 }
    ];
    const STEPS = 8;
    const PATTERNS = {
      pulse: [[3, 0], [3, 4], [1, 2], [1, 6], [0, 4]],
      arp: [[3, 0], [2, 1], [1, 2], [0, 3], [3, 4], [2, 5], [1, 6], [0, 7]],
      sparse: [[0, 0], [2, 2], [3, 4], [1, 6]]
    };
    const playBtn = $('#sq-play');
    const clearBtn = $('#sq-clear');
    const tempo = $('#sq-tempo');
    const tempoOut = $('#sq-tempo-o');
    const vol = $('#sq-vol');
    const volOut = $('#sq-vol-o');
    const status = $('#sq-status');
    const stepEl = $('#sq-step');
    const stepsEl = $('#seq-steps');
    const rhythmBtns = $$('[data-rhythm]');
    const grid = NOTES.map(() => Array(STEPS).fill(false));
    const cells = [];
    let ac = null;
    let master = null;
    let timer = 0;
    let pos = -1;
    let active = false;

    const fillPattern = (pattern) => {
      grid.forEach((row) => row.fill(false));
      pattern.forEach(([row, col]) => { grid[row][col] = true; });
      cells.forEach((cell, index) => {
        const row = Math.floor(index / STEPS);
        const col = index % STEPS;
        cell.setAttribute('aria-pressed', String(grid[row][col]));
      });
    };

    NOTES.forEach((note, row) => {
      for (let col = 0; col < STEPS; col++) {
        const cell = document.createElement('button');
        cell.type = 'button';
        cell.className = 'cell';
        cell.dataset.row = String(row);
        cell.dataset.col = String(col);
        cell.setAttribute('aria-pressed', String(grid[row][col]));
        cell.setAttribute('aria-label', `${note.name}, step ${col + 1}`);
        cell.addEventListener('click', () => {
          grid[row][col] = !grid[row][col];
          cell.setAttribute('aria-pressed', String(grid[row][col]));
          if (ensureAudio() && grid[row][col]) {
            tone(note.f);
            if (!timer) {
              status.textContent = 'Audio is on. Press Start to play the loop.';
              if (onState) onState('Audio off');
            }
          }
        });
        cells.push(cell);
        seq.append(cell);
      }
    });

    for (let col = 0; col < STEPS; col++) {
      const label = document.createElement('span');
      label.textContent = String(col + 1);
      if (col % 4 === 0) label.classList.add('is-downbeat');
      stepsEl.append(label);
    }

    const level = () => (Number(vol.value) / 100) * 0.4;

    const ensureAudio = () => {
      if (!ac) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) {
          status.textContent = 'Web Audio is not supported in this browser.';
          return false;
        }
        ac = new AudioContextClass();
        master = ac.createGain();
        master.gain.value = level();
        master.connect(ac.destination);
      }
      if (ac.state === 'suspended') ac.resume();
      return true;
    };

    const tone = (frequency) => {
      const now = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'triangle';
      osc.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.8, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
      osc.connect(gain);
      gain.connect(master);
      osc.start(now);
      osc.stop(now + 0.4);
    };

    const mark = (col) => {
      cells.forEach((cell, index) => {
        cell.classList.toggle('now', col >= 0 && index % STEPS === col);
      });
      if (stepsEl) {
        [...stepsEl.children].forEach((label, index) => {
          label.classList.toggle('is-now', col >= 0 && index === col);
        });
      }
      if (stepEl) stepEl.textContent = col >= 0 ? String(col + 1).padStart(2, '0') : '—';
    };

    const tick = () => {
      pos = (pos + 1) % STEPS;
      mark(pos);
      NOTES.forEach((note, row) => { if (grid[row][pos]) tone(note.f); });
    };

    const interval = () => 60000 / Number(tempo.value) / 2;

    const updatePlay = () => {
      const label = playBtn.querySelector('span');
      const icon = playBtn.querySelector('i');
      if (label) label.textContent = timer ? 'Stop' : 'Start';
      if (icon) icon.className = 'fa-solid ' + (timer ? 'fa-stop' : 'fa-play');
    };

    const start = () => {
      if (!ensureAudio()) return;
      pos = -1;
      tick();
      timer = setInterval(tick, interval());
      status.textContent = `Playing at ${tempo.value} BPM, in eighth notes.`;
      updatePlay();
      if (onState) onState('Playing');
    };

    const stop = (text) => {
      if (timer) {
        clearInterval(timer);
        timer = 0;
      }
      mark(-1);
      updatePlay();
      status.textContent = text || 'Stopped.';
      if (onState) onState('Audio off');
    };

    playBtn.addEventListener('click', () => (timer ? stop() : start()));
    tempo.addEventListener('input', () => {
      tempoOut.textContent = tempo.value;
      if (timer) {
        clearInterval(timer);
        timer = setInterval(tick, interval());
        status.textContent = `Playing at ${tempo.value} BPM, in eighth notes.`;
      }
    });
    vol.addEventListener('input', () => {
      if (volOut) volOut.textContent = `${vol.value}%`;
      if (master) master.gain.value = level();
    });
    clearBtn.addEventListener('click', () => {
      grid.forEach((row) => row.fill(false));
      cells.forEach((cell) => cell.setAttribute('aria-pressed', 'false'));
      rhythmBtns.forEach((btn) => btn.setAttribute('aria-pressed', 'false'));
      status.textContent = timer ? 'Pattern cleared while playing.' : 'Pattern cleared.';
    });
    rhythmBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const pattern = PATTERNS[btn.dataset.rhythm];
        if (!pattern) return;
        fillPattern(pattern);
        rhythmBtns.forEach((item) => item.setAttribute('aria-pressed', String(item === btn)));
        status.textContent = timer ? `${btn.textContent.trim()} rhythm loaded.` : `${btn.textContent.trim()} rhythm loaded. Press Start to play.`;
      });
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && timer) stop('Stopped because the tab was hidden.');
    });
    document.addEventListener('softspace:transition-start', () => {
      if (timer) stop('Stopped while changing pages.');
    });

    fillPattern(PATTERNS.sparse);
    if (volOut) volOut.textContent = `${vol.value}%`;

    return {
      activate: () => {
        active = true;
        if (!timer) status.textContent = 'Audio is off. Press Start or toggle a cell to enable sound.';
        if (onState) onState(timer ? 'Playing' : 'Audio off');
      },
      deactivate: () => {
        active = false;
        if (timer) stop('Stopped when you left the sequencer.');
      },
      state: () => (timer ? 'Playing' : 'Audio off')
    };
  };

  // --------------------------------------------------------- Code Playground
  const initPlayground = (onState) => {
    const htmlIn = $('#pg-html');
    const cssIn = $('#pg-css');
    const frame = $('#pg-frame');
    if (!htmlIn || !cssIn || !frame) return null;
    const resetBtn = $('#pg-reset');
    const previewBtn = $('#pg-preview-full');
    const preview = $('#pg-preview');
    const statusEl = $('#pg-status');
    const noteEl = $('#pg-note');
    const START = {
      html: '<main class="card">\n  <p class="eyebrow">SoftSpace Lab</p>\n  <h1>Hello, Lab</h1>\n  <p>Edit the HTML and CSS. The preview updates as you type.</p>\n  <button type="button">A button</button>\n</main>',
      css: ':root {\n  color-scheme: light;\n}\nbody {\n  margin: 0;\n  min-height: 100vh;\n  display: grid;\n  place-items: center;\n  font-family: system-ui, sans-serif;\n  background: #f5f2ec;\n  color: #1e2738;\n}\n.card {\n  width: min(420px, calc(100% - 48px));\n  padding: 28px;\n  background: #fff;\n  border: 1px solid #ddd8cd;\n  border-radius: 16px;\n}\n.eyebrow {\n  margin: 0 0 8px;\n  font-size: 11px;\n  letter-spacing: .16em;\n  text-transform: uppercase;\n  color: #3566cc;\n}\nh1 { margin: 0 0 8px; font-size: 2rem; }\np { margin: 0 0 18px; color: #5f6b82; }\nbutton {\n  padding: 10px 16px;\n  font: inherit;\n  color: #fff;\n  background: #1e2738;\n  border: 0;\n  border-radius: 999px;\n  cursor: pointer;\n}'
    };
    let timer = 0;
    let rendered = false;

    const setStatus = (text) => { if (statusEl) statusEl.textContent = text; };

    const render = () => {
      clearTimeout(timer);
      frame.srcdoc = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>${cssIn.value}</style></head><body>${htmlIn.value}</body></html>`;
      rendered = true;
      setStatus('Rendering');
    };

    const queue = () => {
      clearTimeout(timer);
      setStatus('Typing');
      timer = setTimeout(render, 220);
    };

    const load = (announce) => {
      htmlIn.value = START.html;
      cssIn.value = START.css;
      render();
      if (announce) {
        if (noteEl) noteEl.textContent = 'Starter code restored. The preview updated immediately.';
        setStatus('Reset');
      }
    };

    htmlIn.addEventListener('input', queue);
    cssIn.addEventListener('input', queue);
    frame.addEventListener('load', () => {
      if (rendered) setStatus('Updated');
    });
    resetBtn.addEventListener('click', () => load(true));

    const fullPreview = () => {
      if (document.fullscreenElement === preview) {
        document.exitFullscreen();
      } else if (preview.requestFullscreen) {
        preview.requestFullscreen().catch(() => {
          if (noteEl) noteEl.textContent = 'Fullscreen preview could not start in this browser.';
        });
      }
    };

    if (previewBtn) {
      if (!document.fullscreenEnabled || !preview.requestFullscreen) {
        previewBtn.disabled = true;
        previewBtn.title = 'Fullscreen is not supported in this browser.';
      } else {
        previewBtn.addEventListener('click', fullPreview);
        document.addEventListener('fullscreenchange', () => {
          const on = document.fullscreenElement === preview;
          previewBtn.setAttribute('aria-pressed', String(on));
          const label = previewBtn.querySelector('span');
          if (label) label.textContent = on ? 'Exit preview' : 'Fullscreen preview';
          const icon = previewBtn.querySelector('i');
          if (icon) icon.className = 'fa-solid ' + (on ? 'fa-compress' : 'fa-expand');
        });

        const exitBtn = $('#pg-exit');
        if (exitBtn) {
          exitBtn.addEventListener('click', () => {
            if (document.fullscreenElement === preview) {
              document.exitFullscreen().catch(() => {});
            }
          });
        }
      }
    }

    load(false);

    return {
      activate: () => {
        if (!rendered) render();
        if (onState) onState('Live preview');
      },
      deactivate: () => {},
      state: () => 'Live preview',
      resize: () => {}
    };
  };

  // ------------------------------------------------------------- Workbench
  const wb = $('#wb');
  if (!wb) return;

  const INFO = {
    swarm: { no: '01', name: 'Swarm Simulation', engine: 'Canvas 2D, boids', desc: 'Each particle knows only its neighbours: keep a distance, match their direction, stay together. The flock appears from those three rules.', task: 'Click in the middle of a tight group and watch how long it takes to regroup.' },
    sound: { no: '02', name: 'Sound Grid', engine: 'Web Audio API, sequencer', desc: 'A sequencer with four notes and eight steps. The notes belong to one pentatonic scale, so any pattern sounds agreeable.', task: 'Load Arp, then switch off every second step.' },
    playground: { no: '03', name: 'Code Playground', engine: 'Sandboxed iframe, HTML and CSS', desc: 'Write HTML and CSS and see the result as you type. Scripts are switched off inside the preview.', task: 'Change the card radius to 0 and the background to a color you like.' },
    gravity: { no: '04', name: 'Gravity Playground', engine: 'Canvas 2D, particle physics', desc: 'Falling particles pulled by up to five gravity wells. The pull weakens with distance, so close passes bend sharply.', task: 'Set gravity to 0 and place two wells to make particles orbit.' },
    generative: { no: '05', name: 'Generative Art', engine: 'Canvas 2D, procedural drawing', desc: 'More than a hundred short paths follow the same rule from different starting points. One number, the seed, decides the whole picture.', task: 'Pick Bloom, find a seed you like, then save it as an image.' },
    waves: { no: '06', name: 'Wave Interference', engine: 'Canvas 2D, per-pixel field', desc: 'Circular waves meet and either reinforce or cancel each other. The bright bands are places where they agree.', task: 'Clear the field, then add two sources close together.' },
    terrain: { no: '07', name: 'Digital Terrain', engine: 'Canvas 2D, procedural landscape', desc: 'Four ridgelines, each a sum of three waves. Nearer layers move more than distant ones, which is enough to suggest depth.', task: 'Move slowly from left to right and compare the front and back ridges.' },
    typemotion: { no: '08', name: 'Type in Motion', engine: 'Canvas 2D, variable font', desc: 'A variable font changes weight letter by letter. Characters close to the pointer grow heavier and push the word apart.', task: 'Type your own name, then sweep across it.' },
    colorlab: { no: '09', name: 'Color Laboratory', engine: 'Canvas 2D, HSL harmony', desc: 'Six related colors from one hue: three neighbours and three from the opposite side of the wheel.', task: 'Find a palette that feels warm, then click a swatch to copy it.' },
    visualizer: { no: '10', name: 'Sound Visualizer', engine: 'Web Audio API, Canvas 2D', desc: 'Draws the frequencies or the waveform of a sound: a small built-in synth, your microphone or an audio file of your own.', task: 'Choose Microphone and whistle. A clean tone lights up one narrow part of the ring.' },
    cursor: { no: '11', name: 'Cursor Studies', engine: 'Canvas 2D, eased pointer input', desc: 'Three answers to one question: how should a cursor feel? As a ribbon, as a field that notices you, or as a brush.', task: 'Choose Ink and write a word. Slow strokes are heavy, fast strokes are thin.' },
    typedrop: { no: '12', name: 'Type Drop', engine: 'Canvas 2D, rigid body physics', desc: 'Every letter is a solid box with its own weight. They fall, stack and tip over, and you can throw them.', task: 'Drop your name, grab a letter and throw it at the others.' }
  };

  const tabs = $$('.wb-tab');
  const tabStrip = $('.wb-tabs');
  const tabWrap = $('.wb-tabs-wrap');
  let edgeTick = 0;
  const syncTabEdges = () => {
    if (!tabStrip || !tabWrap) return;
    const max = tabStrip.scrollWidth - tabStrip.clientWidth;
    const horizontal = getComputedStyle(tabStrip).flexDirection === 'row';
    tabWrap.classList.toggle('has-left', horizontal && tabStrip.scrollLeft > 4);
    tabWrap.classList.toggle('has-right', horizontal && max > 4 && tabStrip.scrollLeft < max - 4);
    tabStrip.setAttribute('aria-orientation', horizontal ? 'horizontal' : 'vertical');
  };
  if (tabStrip) {
    tabStrip.addEventListener('scroll', () => {
      if (edgeTick) return;
      edgeTick = requestAnimationFrame(() => { edgeTick = 0; syncTabEdges(); });
    }, { passive: true });
    addEventListener('resize', syncTabEdges);
  }
  const panels = {};
  const controls = {};
  $$('.wb-panel').forEach((panel) => { panels[panel.dataset.panel] = panel; });
  $$('[data-controls]').forEach((group) => { controls[group.dataset.controls] = group; });

  // An experiment is created the first time its tab opens, so the page loads only what is used.
  const builtIn = { swarm: initSwarm, sound: initSound, playground: initPlayground };
  const controllers = {};
  const load = (key) => {
    if (key in controllers) return controllers[key];
    const studies = window.SoftSpaceLabStudies;
    const extras = window.SoftSpaceLabExtras;
    if (builtIn[key]) controllers[key] = builtIn[key](setState);
    else if (studies && studies.has(key)) controllers[key] = studies.create(key, setState);
    else controllers[key] = extras ? extras.create(key, setState) : null;
    return controllers[key];
  };

  const nameEl = $('#wb-active-name');
  const noEl = $('#wb-active-no');
  const engineEl = $('#wb-engine');
  const descEl = $('#wb-desc');
  const taskEl = $('#wb-task');
  const saveBtn = $('#wb-save');
  const keysEl = $('#wb-keys');
  const canvasOf = (key) => panels[key] && panels[key].querySelector('canvas');
  const fullBtn = $('#wb-full');
  const wbMain = $('#wb-main');
  let current = null;

  const setInfo = (key) => {
    const info = INFO[key];
    if (!info) return;
    if (nameEl) nameEl.textContent = info.name;
    if (noEl) noEl.textContent = info.no;
    if (engineEl) engineEl.textContent = info.engine;
    if (descEl) descEl.textContent = info.desc;
    if (taskEl) taskEl.textContent = info.task;
    if (saveBtn) saveBtn.hidden = !canvasOf(key);
    if (keysEl) {
      keysEl.hidden = !canvasOf(key);
      keysEl.textContent = key === 'typedrop'
        ? 'Keyboard: focus the stage and type to drop letters. Enter shakes them.'
        : 'Keyboard: focus the stage, move with the arrow keys and press Enter to click.';
    }
  };

  const switchTo = (key, animate = true, updateHash = true) => {
    if (!INFO[key] || key === current) return;
    const index = tabs.findIndex((tab) => tab.dataset.exp === key);
    const oldKey = current;
    const oldPanel = oldKey ? panels[oldKey] : null;
    const nextPanel = panels[key];
    const oldIndex = oldKey ? tabs.findIndex((tab) => tab.dataset.exp === oldKey) : index;
    const direction = index >= oldIndex ? 1 : -1;

    if (oldKey && controllers[oldKey]) controllers[oldKey].deactivate();

    tabs.forEach((tab) => {
      const selected = tab.dataset.exp === key;
      tab.classList.toggle('is-active', selected);
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      // Scroll the tab strip only. scrollIntoView would also move the page.
      if (selected && tabStrip) {
        const strip = tabStrip.getBoundingClientRect();
        const box = tab.getBoundingClientRect();
        tabStrip.scrollLeft += box.left + box.width / 2 - (strip.left + strip.width / 2);
        if (box.top < strip.top) tabStrip.scrollTop -= strip.top - box.top;
        else if (box.bottom > strip.bottom) tabStrip.scrollTop += box.bottom - strip.bottom;
      }
    });

    if (oldPanel && oldPanel !== nextPanel) {
      oldPanel.classList.remove('is-active');
      oldPanel.setAttribute('aria-hidden', 'true');
      oldPanel.setAttribute('inert', '');
    }
    nextPanel.classList.add('is-active');
    nextPanel.removeAttribute('aria-hidden');
    nextPanel.removeAttribute('inert');

    Object.entries(controls).forEach(([controlKey, group]) => {
      group.classList.toggle('is-active', controlKey === key);
    });

    setInfo(key);
    wb.dataset.exp = key; // lab.css gives every experiment its own accent

    if (animate && oldPanel && oldPanel !== nextPanel && canAnimate()) {
      if (gsap) {
        gsap.killTweensOf([oldPanel, nextPanel]);
        Object.values(panels).forEach((panel) => {
          if (panel !== nextPanel) {
            panel.classList.remove('is-leaving');
            gsap.set(panel, { clearProps: 'all' });
          }
        });
        oldPanel.classList.add('is-leaving');
        gsap.fromTo(nextPanel, { autoAlpha: 0, x: direction * 26 }, {
          autoAlpha: 1,
          x: 0,
          duration: 0.4,
          ease: 'power2.out',
          onComplete: () => gsap.set(nextPanel, { clearProps: 'all' })
        });
        gsap.to(oldPanel, {
          autoAlpha: 0,
          x: direction * -26,
          duration: 0.3,
          ease: 'power2.in',
          onComplete: () => {
            oldPanel.classList.remove('is-leaving');
            gsap.set(oldPanel, { clearProps: 'all' });
          }
        });
      }
    } else if (oldPanel && oldPanel !== nextPanel) {
      oldPanel.classList.remove('is-leaving');
      if (gsap) gsap.set([oldPanel, nextPanel], { clearProps: 'all' });
    }

    current = key;
    if (load(key) && controllers[key].activate) controllers[key].activate();
    if (controllers[key] && controllers[key].state) setState(controllers[key].state());

    if (updateHash && location.hash !== '#' + key) {
      try { history.replaceState(null, '', '#' + key); } catch (error) { /* file:// can reject */ }
    }
    requestAnimationFrame(syncTabEdges);
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => switchTo(tab.dataset.exp));
    tab.addEventListener('keydown', (event) => {
      const index = tabs.indexOf(tab);
      let next = null;
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      if (next == null) return;
      event.preventDefault();
      tabs[next].focus();
      switchTo(tabs[next].dataset.exp);
    });
  });

  if (fullBtn && wbMain) {
    if (!document.fullscreenEnabled || !wbMain.requestFullscreen) {
      fullBtn.disabled = true;
      fullBtn.title = 'Fullscreen is not supported in this browser.';
    } else {
      fullBtn.addEventListener('click', () => {
        if (document.fullscreenElement) document.exitFullscreen();
        else wbMain.requestFullscreen().catch(() => {
          fullBtn.title = 'Fullscreen could not start in this browser.';
        });
      });
      document.addEventListener('fullscreenchange', () => {
        const on = document.fullscreenElement === wbMain;
        fullBtn.setAttribute('aria-pressed', String(on));
        const label = fullBtn.querySelector('span');
        if (label) label.textContent = on ? 'Exit' : 'Fullscreen';
        const icon = fullBtn.querySelector('i');
        if (icon) icon.className = 'fa-solid ' + (on ? 'fa-compress' : 'fa-expand');
        setTimeout(() => {
          if (controllers[current] && controllers[current].resize) controllers[current].resize();
        }, 260);
      });
    }
  }

  // ---------- Keyboard control for canvas stages ----------
  // Arrow keys move a virtual pointer. The experiments receive the same events a mouse would send.
  const cursors = {};
  const STEP = 26;
  const sendPointer = (canvas, type, point, button = 0) => {
    const rect = canvas.getBoundingClientRect();
    canvas.dispatchEvent(new PointerEvent(type, {
      clientX: rect.left + point.x, clientY: rect.top + point.y,
      button, buttons: type === 'pointerdown' ? 1 : 0, pointerType: 'mouse', bubbles: true
    }));
  };
  Object.keys(panels).forEach((key) => {
    const canvas = canvasOf(key);
    if (!canvas || key === 'typedrop') return;
    const directions = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    panels[key].addEventListener('keydown', (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const point = cursors[key] || (cursors[key] = { x: width / 2, y: height / 2 });
      const direction = directions[event.key];
      if (direction) {
        point.x = Math.min(width - 1, Math.max(1, point.x + direction[0] * STEP));
        point.y = Math.min(height - 1, Math.max(1, point.y + direction[1] * STEP));
      } else if (event.key === 'Enter' || event.key === ' ') {
        sendPointer(canvas, 'pointerdown', point);
        sendPointer(canvas, 'pointerup', point);
      } else if (key === 'gravity' && (event.key === 'Delete' || event.key === 'Backspace')) {
        sendPointer(canvas, 'pointerdown', point, 2);
      } else return;
      event.preventDefault();
      sendPointer(canvas, 'pointermove', point);
    });
    panels[key].addEventListener('blur', () => { if (cursors[key]) sendPointer(canvas, 'pointerleave', cursors[key]); });
  });

  // ---------- Save the current picture ----------
  if (saveBtn) {
    saveBtn.addEventListener('click', () => {
      const canvas = canvasOf(current);
      if (!canvas) return;
      canvas.toBlob((blob) => {
        if (!blob) return;
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `softspace-lab-${current}.png`;
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 4000);
        setState('Image saved');
      }, 'image/png');
    });
  }

  // Older links used #panel-gravity; both forms open the right experiment.
  const keyFromHash = () => location.hash.replace(/^#(panel-)?/, '');
  const linked = Boolean(INFO[keyFromHash()]);
  if (linked && location.hash.startsWith('#panel-')) {
    // Drop the prefix so the browser does not also jump to the panel element.
    try { history.replaceState(null, '', '#' + keyFromHash()); } catch (error) { /* file:// can reject */ }
  }
  switchTo(linked ? keyFromHash() : 'swarm', false, false);
  if (linked) requestAnimationFrame(() => wb.scrollIntoView({ block: 'start', behavior: 'instant' }));
  syncTabEdges();
  requestAnimationFrame(syncTabEdges);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncTabEdges);

  // ---------- Opening links and gallery ----------
  document.querySelectorAll('.lab-open a[href^="#"], .lg-grid a').forEach((link) => {
    const key = link.hash.slice(1);
    if (!INFO[key]) return;
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      switchTo(key, false);
      wb.scrollIntoView({ block: 'start', behavior: reduce.matches ? 'instant' : 'smooth' });
      // Keyboard visitors continue from the chosen experiment, not from the gallery.
      tabs.find((tab) => tab.dataset.exp === key).focus({ preventScroll: true });
    });
  });

  addEventListener('hashchange', () => {
    const key = keyFromHash();
    if (INFO[key]) switchTo(key, true, false);
  });
})();
