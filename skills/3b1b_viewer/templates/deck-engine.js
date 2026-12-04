window.PaperDeck = (() => {
  const controllers = {};
  let slideEls = [];
  let slideIdx = 0;
  let beatIdx = 0;
  let slideTime = 0;
  let wheelLock = false;

  const MATH_DELIMITERS = [
    { left: '$$', right: '$$', display: true },
    { left: '$', right: '$', display: false },
    { left: '\\(', right: '\\)', display: false },
    { left: '\\[', right: '\\]', display: true }
  ];

  function renderMath(root = document.body) {
    if (!window.katex) return;
    root.querySelectorAll('.math-display[data-tex]').forEach(el => {
      katex.render(el.dataset.tex, el, { displayMode: true, throwOnError: false });
    });
    root.querySelectorAll('.math-inline[data-tex]').forEach(el => {
      katex.render(el.dataset.tex, el, { displayMode: false, throwOnError: false });
    });
    if (window.renderMathInElement) {
      window.renderMathInElement(root, {
        delimiters: MATH_DELIMITERS,
        throwOnError: false
      });
    }
  }

  function setCaption(id, htmlOrText) {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = htmlOrText;
    renderMath(el);
  }

  function currentBeats() {
    return Number(slideEls[slideIdx]?.dataset.beats || 1);
  }

  function updateUI() {
    slideEls.forEach((el, i) => el.classList.toggle('active', i === slideIdx));
    const counter = document.getElementById('slideCounter');
    if (counter) counter.textContent = `${slideIdx + 1} / ${slideEls.length}`;

    const total = currentBeats();
    const dots = document.getElementById('beatDots');
    if (dots) {
      dots.innerHTML = '';
      for (let b = 0; b < total; b++) {
        const d = document.createElement('span');
        d.className = 'beat-dot' + (b <= beatIdx ? ' on' : '');
        dots.appendChild(d);
      }
    }
    const fill = document.getElementById('progressFill');
    if (fill) {
      const pct = ((slideIdx + (beatIdx + 1) / total) / slideEls.length) * 100;
      fill.style.width = `${pct}%`;
    }
    const activeSlide = slideEls[slideIdx];
    // Root-cause fix for JS/LaTeX escaping bugs: read beat captions directly from HTML <div class="beat-captions">
    if (activeSlide) {
      const capSource = activeSlide.querySelectorAll('.beat-captions > *');
      const capTarget = activeSlide.querySelector('.beat-caption');
      if (capSource.length > 0 && capTarget) {
        const chosen = capSource[Math.min(beatIdx, capSource.length - 1)];
        capTarget.innerHTML = chosen.innerHTML;
        renderMath(capTarget);
      }
    }
    const id = activeSlide?.dataset.id;
    if (id && controllers[id]?.onBeat) controllers[id].onBeat(beatIdx);
  }

  function nextStep() {
    if (beatIdx + 1 < currentBeats()) beatIdx++;
    else if (slideIdx + 1 < slideEls.length) { slideIdx++; beatIdx = 0; slideTime = 0; }
    updateUI();
  }

  function prevStep() {
    if (beatIdx > 0) beatIdx--;
    else if (slideIdx > 0) { slideIdx--; beatIdx = currentBeats() - 1; slideTime = 0; }
    updateUI();
  }

  function replaySlide() { beatIdx = 0; slideTime = 0; updateUI(); }

  function toggleNotes() { document.getElementById('notesDrawer')?.classList.toggle('open'); }
  function captureNote() {
    const drawer = document.getElementById('notesDrawer');
    const ta = document.getElementById('notesText');
    if (!drawer || !ta) return;
    drawer.classList.add('open');
    const title = slideEls[slideIdx]?.dataset.title || `Slide ${slideIdx + 1}`;
    ta.value = (ta.value ? ta.value + '\n' : '') + `[Slide ${slideIdx + 1} · Beat ${beatIdx + 1} · ${title}]: `;
    ta.focus();
  }

  function fitCanvas(canvas) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(1, rect.width), h = Math.max(1, rect.height);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }

  function isLight() {
    return document.documentElement.dataset.theme === 'light';
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('paper3b1b_theme', theme); } catch (_) {}
    const btn = document.getElementById('btnTheme');
    if (btn) btn.textContent = theme === 'light' ? '☾ 3b1b深色' : '☀ 浅色';
  }

  function toggleTheme() {
    applyTheme(isLight() ? 'dark' : 'light');
  }

  function drawGrid(ctx, w, h, step = 40) {
    ctx.strokeStyle = isLight() ? 'rgba(15,23,42,0.06)' : 'rgba(255,255,255,0.035)';
    ctx.lineWidth = 1;
    for (let x = step; x < w; x += step) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = step; y < h; y += step) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
  }

  // Lightweight interactive 3D orbit camera for 3D/4D Canvas scenes (zero dependencies)
  function createOrbit3D(canvas, opts = {}) {
    const state = {
      yaw: opts.yaw ?? -0.55,
      pitch: opts.pitch ?? 0.42,
      dist: opts.dist ?? 5.0,
      fov: opts.fov ?? 440,
      autoSpin: opts.autoSpin ?? 0.22,
      dragging: false,
      lastX: 0,
      lastY: 0
    };
    canvas.style.cursor = 'grab';
    canvas.addEventListener('pointerdown', e => {
      state.dragging = true;
      state.autoSpin = 0;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      canvas.style.cursor = 'grabbing';
      canvas.setPointerCapture?.(e.pointerId);
    });
    canvas.addEventListener('pointermove', e => {
      if (!state.dragging) return;
      state.yaw += (e.clientX - state.lastX) * 0.008;
      state.pitch = Math.max(-1.25, Math.min(1.25, state.pitch + (e.clientY - state.lastY) * 0.008));
      state.lastX = e.clientX;
      state.lastY = e.clientY;
    });
    const endDrag = () => { state.dragging = false; canvas.style.cursor = 'grab'; };
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);

    function step(dt) {
      if (!state.dragging && state.autoSpin) state.yaw += dt * state.autoSpin;
    }

    function project(p, w, h, centerOffsetY = 0) {
      const cy = Math.cos(state.yaw), sy = Math.sin(state.yaw);
      const cp = Math.cos(state.pitch), sp = Math.sin(state.pitch);
      // Rotate around Y (yaw), then X (pitch)
      const x1 = p[0] * cy + p[2] * sy;
      const z1 = -p[0] * sy + p[2] * cy;
      const y2 = p[1] * cp - z1 * sp;
      const z2 = p[1] * sp + z1 * cp;
      const depth = state.dist - z2;
      const scale = state.fov / Math.max(0.4, depth);
      return {
        x: w * 0.5 + x1 * scale,
        y: h * 0.5 + centerOffsetY - y2 * scale,
        z: z2,
        scale
      };
    }

    function drawArrow3D(ctx, p0, p1, w, h, color, width = 2.4, offsetY = 0) {
      const a = project(p0, w, h, offsetY);
      const b = project(p1, w, h, offsetY);
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      const ang = Math.atan2(b.y - a.y, b.x - a.x);
      const hl = 9;
      ctx.beginPath();
      ctx.moveTo(b.x, b.y);
      ctx.lineTo(b.x - hl * Math.cos(ang - 0.42), b.y - hl * Math.sin(ang - 0.42));
      ctx.lineTo(b.x - hl * Math.cos(ang + 0.42), b.y - hl * Math.sin(ang + 0.42));
      ctx.closePath();
      ctx.fill();
      return { a, b };
    }

    function drawEllipsoid3D(ctx, center, radii, rotZ, w, h, fill, stroke, offsetY = 0) {
      // Draw 3D wireframe latitude/longitude rings + translucent glow for a 3D Gaussian
      const c = project(center, w, h, offsetY);
      const rx = radii[0] * c.scale, ry = radii[1] * c.scale;
      const grad = ctx.createRadialGradient(c.x - rx * 0.2, c.y - ry * 0.2, 2, c.x, c.y, Math.max(rx, ry) * 1.15);
      grad.addColorStop(0, fill);
      grad.addColorStop(1, 'rgba(46,196,182,0.02)');
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate(rotZ);
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = stroke; ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();

      // 3 orthogonal 3D rings to convey unmistakable 3D volume
      const planes = [
        (a) => [center[0] + radii[0] * Math.cos(a), center[1] + radii[1] * Math.sin(a), center[2]],
        (a) => [center[0] + radii[0] * Math.cos(a), center[1], center[2] + radii[2] * Math.sin(a)],
        (a) => [center[0], center[1] + radii[1] * Math.cos(a), center[2] + radii[2] * Math.sin(a)]
      ];
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.05;
      ctx.globalAlpha = 0.55;
      planes.forEach(fn => {
        ctx.beginPath();
        for (let i = 0; i <= 28; i++) {
          const pt = project(fn((i / 28) * Math.PI * 2), w, h, offsetY);
          i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
      });
      ctx.globalAlpha = 1;
      return c;
    }

    return { state, step, project, drawArrow3D, drawEllipsoid3D };
  }

  function register(id, ctrl) { controllers[id] = ctrl; }

  function toggleFormulaStrip(forceState) {
    const active = slideEls[slideIdx];
    const strip = active?.querySelector('.formula-strip');
    if (!strip) return;
    const collapsed = typeof forceState === 'boolean' ? forceState : !strip.classList.contains('collapsed');
    strip.classList.toggle('collapsed', collapsed);
    const btn = strip.querySelector('.strip-toggle');
    if (btn) btn.textContent = collapsed ? '▴ 展开公式说明 (F)' : '▾ 收起说明 (F)';
  }

  function setupCollapsiblePanels() {
    // 1. Add collapse/expand bar to every .formula-strip
    document.querySelectorAll('.formula-strip').forEach(strip => {
      if (strip.querySelector('.strip-bar')) return;
      const bar = document.createElement('div');
      bar.className = 'strip-bar';
      const label = document.createElement('span');
      label.className = 'strip-bar-label';
      label.textContent = '公式与说明（可折叠以全屏看图）';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'strip-toggle';
      btn.textContent = '▾ 收起说明 (F)';
      btn.addEventListener('click', () => {
        const collapsed = strip.classList.toggle('collapsed');
        btn.textContent = collapsed ? '▴ 展开公式说明 (F)' : '▾ 收起说明 (F)';
      });
      bar.appendChild(label);
      bar.appendChild(btn);
      strip.insertBefore(bar, strip.firstChild);
    });

    // 2. Add compact ⚙ collapse button to .stage-controls that contain sliders or buttons
    document.querySelectorAll('.stage-controls').forEach(ctrl => {
      if (ctrl.querySelector('.ctrl-toggle')) return;
      if (!ctrl.querySelector('input, button, select')) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ctrl-toggle';
      btn.title = '收起 / 展开参数控制条';
      btn.textContent = '⚙ 收起';
      btn.addEventListener('click', () => {
        const collapsed = ctrl.classList.toggle('collapsed');
        btn.textContent = collapsed ? '⚙ 参数' : '⚙ 收起';
      });
      ctrl.appendChild(btn);
    });
  }

  function init() {
    slideEls = Array.from(document.querySelectorAll('.slide'));
    setupCollapsiblePanels();
    // Auto-inject theme toggle button into nav-bar so all decks get Dark/Light switching for free
    const nav = document.querySelector('.nav-bar');
    if (nav && !document.getElementById('btnTheme')) {
      const btn = document.createElement('button');
      btn.id = 'btnTheme';
      btn.className = 'nav-btn';
      btn.title = '切换 3b1b 深色 / 学术浅色模式 (D)';
      btn.addEventListener('click', toggleTheme);
      const nextBtn = document.getElementById('btnNext');
      nav.insertBefore(btn, nextBtn || null);
    }
    let saved = 'dark';
    try { saved = localStorage.getItem('paper3b1b_theme') || 'dark'; } catch (_) {}
    applyTheme(saved);

    renderMath(document.body);
    const ensureMathReady = () => {
      if (window.katex && window.renderMathInElement) {
        renderMath(document.body);
        const id = slideEls[slideIdx]?.dataset.id;
        if (id && controllers[id]?.onBeat) controllers[id].onBeat(beatIdx);
        return true;
      }
      return false;
    };
    window.addEventListener('DOMContentLoaded', ensureMathReady);
    window.addEventListener('load', ensureMathReady);
    // Fallback polling up to 4s in case defer CDN scripts finish after DOMContentLoaded
    let mathTries = 0;
    const mathTimer = setInterval(() => {
      if (ensureMathReady() || ++mathTries > 20) clearInterval(mathTimer);
    }, 200);
    window.addEventListener('keydown', e => {
      if (document.activeElement.tagName === 'TEXTAREA') return;
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') { e.preventDefault(); nextStep(); }
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); prevStep(); }
      else if (e.key.toLowerCase() === 'r') replaySlide();
      else if (e.key.toLowerCase() === 'd') toggleTheme();
      else if (e.key.toLowerCase() === 'f') toggleFormulaStrip();
      else if (e.key.toLowerCase() === 'n') toggleNotes();
      else if (e.key.toLowerCase() === 't') captureNote();
    });
    window.addEventListener('wheel', e => {
      if (wheelLock || document.getElementById('notesDrawer')?.classList.contains('open')) return;
      const scroller = e.target.closest('.formula-strip, .info-panel, .grid-cards, .stage');
      if (scroller && scroller.scrollHeight > scroller.clientHeight + 4) return;
      if (Math.abs(e.deltaY) < 24) return;
      wheelLock = true;
      if (e.deltaY > 0) nextStep(); else prevStep();
      setTimeout(() => { wheelLock = false; }, 380);
    }, { passive: true });

    document.getElementById('btnNext')?.addEventListener('click', nextStep);
    document.getElementById('btnPrev')?.addEventListener('click', prevStep);
    document.getElementById('btnReplay')?.addEventListener('click', replaySlide);
    document.getElementById('btnNotes')?.addEventListener('click', toggleNotes);
    document.getElementById('btnCloseNotes')?.addEventListener('click', toggleNotes);
    document.getElementById('btnCapture')?.addEventListener('click', captureNote);
    document.getElementById('btnCopyNotes')?.addEventListener('click', () => {
      const ta = document.getElementById('notesText');
      const btn = document.getElementById('btnCopyNotes');
      if (ta) navigator.clipboard.writeText(ta.value);
      if (btn) { btn.textContent = '已复制 ✓'; setTimeout(() => btn.textContent = '复制全部', 1200); }
    });

    updateUI();
    let lastTs = performance.now();
    (function loop(now) {
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;
      slideTime += dt;
      const id = slideEls[slideIdx]?.dataset.id;
      if (id && controllers[id]?.render) controllers[id].render(dt, slideTime, beatIdx);
      requestAnimationFrame(loop);
    })(lastTs);
  }

  return { register, init, fitCanvas, drawGrid, renderMath, setCaption, createOrbit3D, isLight, toggleTheme };
})();
