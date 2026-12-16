/**
 * JAIJITESH SURYAPRAKASH: PORTFOLIO ENGINE
 * Quiet, exact client-side interactions with accessibility and reduced-motion discipline.
 */

const AUTOBOT_LAYERS = [
  {
    group: 'Low level · Layer 1 of 12',
    title: 'Hardware abstraction',
    body: 'Isolates ESP32-WROOM-32 pin mappings, motor driver PWM channels, I2C peripherals, and quadrature encoder interrupts behind clean C++ interfaces so upper control and autonomy layers stay modular and testable.',
    hw: 'Boundary: Motor H-bridge PWM, optical quadrature encoders, QMI8658 6-axis IMU, INA219 power bus.'
  },
  {
    group: 'Control · Layer 2 of 12',
    title: 'Motion and PID control',
    body: 'Regulates left and right tracked drive velocities through closed-loop PID feedback paired with smooth acceleration trajectory profiling so turns and speed transitions remain predictable across changing floor friction.',
    hw: 'Inputs: Quadrature encoder velocity ticks, target linear and angular velocity commands.'
  },
  {
    group: 'Localization · Layer 3 of 12',
    title: 'Navigation and odometry',
    body: 'Integrates differential track displacements and heading updates into continuous pose estimates (x, y, heading) so autonomous routines can track distance travelled and orientation relative to origin.',
    hw: 'Outputs: Continuous pose estimate feeding waypoint guidance and telemetry HUD.'
  },
  {
    group: 'Sensing · Layer 4 of 12',
    title: 'Sensor fusion and perception',
    body: 'Combines six-axis inertial data from the QMI8658 IMU with wheel odometry and INA219 bus voltage and current telemetry to stabilize heading estimates and observe electrical load under real drive conditions.',
    hw: 'Sensors: QMI8658 accelerometer and gyroscope, INA219 voltage and current telemetry.'
  },
  {
    group: 'Autonomy · Layer 5 of 12',
    title: 'Behaviour arbitration',
    body: 'Resolves competing drive requests between manual operator commands, autonomous waypoint guidance, and protective overrides through explicit priority rules rather than tangled conditional flags.',
    hw: 'Role: Single point of authority selecting the active command vector.'
  },
  {
    group: 'Autonomy · Layer 6 of 12',
    title: 'Mission execution',
    body: 'Tracks multi-step autonomous sequences as explicit state transitions (launch, transit, hold, return, and completion) so missions can pause, resume, or abort cleanly on command.',
    hw: 'Coordinates: Waypoint planner, behaviour arbiter, and operator state reporting.'
  },
  {
    group: 'Planning · Layer 7 of 12',
    title: 'Waypoint planning',
    body: 'Converts ordered target coordinates into heading and speed references for the motion layer, managing arrival tolerances and smooth turn transitions between consecutive path segments.',
    hw: 'Interfaces: Browser HUD mission uploads and live odometry pose feedback.'
  },
  {
    group: 'State · Layer 8 of 12',
    title: 'Persistent configuration',
    body: 'Stores tunable PID gains, kinematics constants, sensor calibration offsets, and safety thresholds in non-volatile ESP32 storage so bench tuning survives power cycles without recompiling firmware.',
    hw: 'Storage: ESP32 non-volatile flash parameters with runtime validation.'
  },
  {
    group: 'Telemetry · Layer 9 of 12',
    title: 'WebSocket communication',
    body: 'Streams live robot pose, velocity, inertial attitude, and INA219 power telemetry to the browser-based command HUD while accepting structured control and mission packets over a persistent socket.',
    hw: 'Transport: Low-overhead JSON and binary-friendly WebSocket messaging over Wi-Fi.'
  },
  {
    group: 'Runtime · Layer 10 of 12',
    title: 'Event distribution',
    body: 'Decouples producers and consumers inside the firmware through typed internal events (mode switches, faults, mission progress, and telemetry ticks), avoiding brittle circular dependencies between subsystems.',
    hw: 'Pattern: Lightweight internal event bus across firmware modules.'
  },
  {
    group: 'RTOS · Layer 11 of 12',
    title: 'Task scheduling',
    body: 'Separates time-sensitive motor control and sensor reads from Wi-Fi networking and WebSocket serialization across dedicated FreeRTOS tasks with clear stack budgets and priority ordering.',
    hw: 'Runtime: FreeRTOS dual-core task partitioning on ESP32-WROOM-32.'
  },
  {
    group: 'Failsafe · Layer 12 of 12',
    title: 'Safety supervision',
    body: 'Monitors communication heartbeats, brownout or over-current conditions via INA219 telemetry, and unexpected state faults, cutting motor output cleanly into a safe stopped state whenever invariants break.',
    hw: 'Authority: Highest-priority failsafe override above manual and autonomous modes.'
  }
];

export class PortfolioEngine {
  constructor() {
    this.toastTimer = null;
    this.init();
  }

  init() {
    this.initHeaderScroll();
    this.initMobileMenu();
    this.initEmailCopy();
    this.initContactForm();
    this.initProjectLedger();
    this.initAutoBotExplorer();
    this.initWindSimInstrument();
    this.initRevealFallback();
  }

  /* --- Quiet Header Surface Shift on Scroll --- */
  initHeaderScroll() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    const update = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
  }

  /* --- Accessible Mobile Navigation --- */
  initMobileMenu() {
    const btn = document.querySelector('.mobile-menu-btn');
    const nav = document.getElementById('primaryNav');
    if (!btn || !nav) return;

    const label = btn.querySelector('span');

    const closeMenu = () => {
      nav.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
      if (label) label.textContent = 'Menu';
      document.body.style.overflow = '';
    };

    const toggleMenu = () => {
      const opening = !nav.classList.contains('is-open');
      nav.classList.toggle('is-open', opening);
      btn.setAttribute('aria-expanded', String(opening));
      if (label) label.textContent = opening ? 'Close' : 'Menu';
      document.body.style.overflow = opening ? 'hidden' : '';
    };

    btn.addEventListener('click', toggleMenu);

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    window.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        closeMenu();
        btn.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 900 && nav.classList.contains('is-open')) {
        closeMenu();
      }
    }, { passive: true });
  }

  /* --- Accessible Floating Toast --- */
  showToast(message) {
    let toast = document.getElementById('portfolioToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'portfolioToast';
      toast.className = 'toast-banner';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.classList.add('is-visible');

    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2800);
  }

  /* --- One-Click Email Copy --- */
  initEmailCopy() {
    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-action="copy-email"]');
      if (!trigger) return;

      event.preventDefault();
      const email = trigger.dataset.email || 'jaijiteshsp@gmail.com';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email)
          .then(() => this.showToast(`Copied ${email}`))
          .catch(() => this.showToast(`Email: ${email}`));
      } else {
        this.showToast(`Email: ${email}`);
      }
    });
  }

  /* --- Honest Contact Mailto Form --- */
  initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = (document.getElementById('name')?.value || '').trim();
      const email = (document.getElementById('email')?.value || '').trim();
      const subject = (document.getElementById('subject')?.value || 'Portfolio Inquiry').trim();
      const message = (document.getElementById('message')?.value || '').trim();

      const body = `Hi Jaijitesh,\n\n${message}\n\nFrom: ${name} (${email})`;
      const mailto = `mailto:jaijiteshsp@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(body).catch(() => {});
      }

      this.showToast('Draft copied to clipboard. Opening mail client...');
      setTimeout(() => {
        window.location.href = mailto;
      }, 320);
    });
  }

  /* --- Quiet Project Ledger Side Preview --- */
  initProjectLedger() {
    const ledger = document.getElementById('projectLedger');
    const previewImg = document.getElementById('ledgerPreviewImg');
    const previewCaption = document.getElementById('ledgerPreviewCaption');
    if (!ledger || !previewImg || !previewCaption) return;

    const rows = Array.from(ledger.querySelectorAll('.ledger-row'));
    let activeSrc = previewImg.getAttribute('src');

    const activateRow = (row) => {
      rows.forEach((r) => r.classList.toggle('is-selected', r === row));
      const nextSrc = row.dataset.preview;
      const nextCaption = row.dataset.caption;

      if (nextCaption) previewCaption.textContent = nextCaption;
      if (nextSrc && nextSrc !== activeSrc) {
        activeSrc = nextSrc;
        previewImg.style.opacity = '0.35';
        previewImg.src = nextSrc;
        previewImg.onload = () => {
          previewImg.style.opacity = '1';
        };
      }
    };

    rows.forEach((row) => {
      row.addEventListener('mouseenter', () => activateRow(row));
      row.addEventListener('focus', () => activateRow(row));
    });
  }

  /* --- AutoBot 12-Layer Firmware Architecture Inspector --- */
  initAutoBotExplorer() {
    const container = document.getElementById('autobotExplorer');
    if (!container) return;

    const buttons = Array.from(container.querySelectorAll('.arch-layer-btn'));
    const groupEl = document.getElementById('archLayerGroup');
    const titleEl = document.getElementById('archLayerTitle');
    const bodyEl = document.getElementById('archLayerBody');
    const hwEl = document.getElementById('archLayerHw');
    if (!buttons.length || !groupEl || !titleEl || !bodyEl || !hwEl) return;

    const selectLayer = (index) => {
      const layer = AUTOBOT_LAYERS[index];
      if (!layer) return;

      buttons.forEach((btn, i) => {
        const selected = i === index;
        btn.setAttribute('aria-selected', String(selected));
        btn.tabIndex = selected ? 0 : -1;
      });

      groupEl.textContent = layer.group;
      titleEl.textContent = layer.title;
      bodyEl.textContent = layer.body;
      hwEl.textContent = layer.hw;
    };

    buttons.forEach((btn, index) => {
      btn.tabIndex = index === 0 ? 0 : -1;
      btn.addEventListener('click', () => selectLayer(index));
      btn.addEventListener('keydown', (event) => {
        let next = null;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
          next = (index + 1) % buttons.length;
        } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
          next = (index - 1 + buttons.length) % buttons.length;
        } else if (event.key === 'Home') {
          next = 0;
        } else if (event.key === 'End') {
          next = buttons.length - 1;
        }
        if (next !== null) {
          event.preventDefault();
          selectLayer(next);
          buttons[next].focus();
        }
      });
    });
  }

  /* --- Interactive Reduced-Order Airfoil Streamline Instrument (WindSim) --- */
  initWindSimInstrument() {
    const canvas = document.getElementById('windsimLabCanvas');
    const aoaSlider = document.getElementById('aoaSlider');
    const speedSlider = document.getElementById('speedSlider');
    const aoaOutput = document.getElementById('aoaOutput');
    const speedOutput = document.getElementById('speedOutput');
    const clReadout = document.getElementById('clReadout');
    const cdReadout = document.getElementById('cdReadout');
    const regimeReadout = document.getElementById('regimeReadout');
    const toggleBtn = document.getElementById('windsimToggleBtn');

    if (!canvas || !aoaSlider || !speedSlider) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let isPlaying = !prefersReducedMotion;
    let isVisible = true;
    let phase = 0;

    if (toggleBtn) {
      toggleBtn.textContent = isPlaying ? 'Pause flow' : 'Play flow';
      toggleBtn.addEventListener('click', () => {
        isPlaying = !isPlaying;
        toggleBtn.textContent = isPlaying ? 'Pause flow' : 'Play flow';
        if (isPlaying) drawFrame();
      });
    }

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    }, { threshold: 0.05 });
    observer.observe(canvas);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.parentElement.getBoundingClientRect();
      const width = Math.max(300, Math.floor(rect.width));
      const height = 260;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      canvas.dataset.cssWidth = String(width);
      canvas.dataset.cssHeight = String(height);
    };
    resize();
    window.addEventListener('resize', () => {
      resize();
      renderStaticOrAnimated(0);
    }, { passive: true });

    // Thin-airfoil reduced-order model (NACA 2412 cambered approximation)
    const computeAero = (aoaDeg) => {
      const zeroLiftDeg = -2.1;
      const effRad = ((aoaDeg - zeroLiftDeg) * Math.PI) / 180;
      const stallStart = 12.0;

      let cl = 2 * Math.PI * Math.sin(effRad);
      let stallFactor = 0;
      let regime = 'Attached';

      if (aoaDeg > stallStart) {
        stallFactor = Math.min(1, (aoaDeg - stallStart) / 4.5);
        cl = cl * (1 - 0.52 * stallFactor);
        regime = stallFactor > 0.35 ? 'Separated wake' : 'Near stall';
      } else if (aoaDeg > 10.0) {
        regime = 'High lift';
      }

      const cd0 = 0.014;
      const aspectRatio = 7.5;
      const oswald = 0.82;
      const cdInduced = (cl * cl) / (Math.PI * aspectRatio * oswald);
      const cdSeparation = stallFactor * stallFactor * 0.14;
      const cd = cd0 + cdInduced + cdSeparation;

      return { cl, cd, stallFactor, regime };
    };

    const updateMetrics = () => {
      const aoa = parseFloat(aoaSlider.value);
      const speed = parseFloat(speedSlider.value);
      const { cl, cd, regime } = computeAero(aoa);

      if (aoaOutput) aoaOutput.textContent = `${aoa.toFixed(1)}\u00B0`;
      if (speedOutput) speedOutput.textContent = `${speed.toFixed(0)} m\u00B7s\u207B\u00B9`;
      if (clReadout) clReadout.textContent = cl.toFixed(2);
      if (cdReadout) cdReadout.textContent = cd.toFixed(3);
      if (regimeReadout) {
        regimeReadout.textContent = regime;
        regimeReadout.classList.toggle('is-stall', regime === 'Separated wake');
      }
    };

    // Build NACA 2412 profile points in normalized chord [0..1]
    const buildAirfoilPath = (chord) => {
      const upper = [];
      const lower = [];
      const m = 0.02;
      const p = 0.4;
      const t = 0.12;
      const steps = 36;

      for (let i = 0; i <= steps; i++) {
        const beta = (i / steps) * Math.PI;
        const x = 0.5 * (1 - Math.cos(beta));
        const yt = 5 * t * (
          0.2969 * Math.sqrt(x) -
          0.1260 * x -
          0.3516 * x * x +
          0.2843 * x * x * x -
          0.1015 * x * x * x * x
        );
        let yc = 0;
        let dyc = 0;
        if (x < p) {
          yc = (m / (p * p)) * (2 * p * x - x * x);
          dyc = (2 * m / (p * p)) * (p - x);
        } else {
          yc = (m / ((1 - p) * (1 - p))) * ((1 - 2 * p) + 2 * p * x - x * x);
          dyc = (2 * m / ((1 - p) * (1 - p))) * (p - x);
        }
        const theta = Math.atan(dyc);
        upper.push({
          x: (x - yt * Math.sin(theta) - 0.35) * chord,
          y: -(yc + yt * Math.cos(theta)) * chord
        });
        lower.push({
          x: (x + yt * Math.sin(theta) - 0.35) * chord,
          y: -(yc - yt * Math.cos(theta)) * chord
        });
      }
      return { upper, lower };
    };

    const renderStaticOrAnimated = (dt) => {
      const w = parseFloat(canvas.dataset.cssWidth) || 800;
      const h = parseFloat(canvas.dataset.cssHeight) || 260;
      const aoa = parseFloat(aoaSlider.value);
      const speed = parseFloat(speedSlider.value);
      const { cl, stallFactor } = computeAero(aoa);

      phase += dt * (speed * 0.045);

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#1f3038';
      ctx.fillRect(0, 0, w, h);

      const cx = w * 0.44;
      const cy = h * 0.53;
      const chord = Math.min(230, w * 0.34);
      const aoaRad = (aoa * Math.PI) / 180;

      // Subtle wind-tunnel reference centerline
      ctx.strokeStyle = 'rgba(247, 249, 250, 0.08)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.moveTo(20, cy);
      ctx.lineTo(w - 20, cy);
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw laminar streamlines around cambered airfoil
      const lineCount = 13;
      const circulation = cl * 24;

      for (let i = 0; i < lineCount; i++) {
        const norm = (i / (lineCount - 1)) * 2 - 1; // -1..1
        const baseY = cy + norm * (h * 0.4);
        const isNearCore = Math.abs(norm) < 0.38;

        ctx.beginPath();
        const segs = 90;
        for (let s = 0; s <= segs; s++) {
          const x = (s / segs) * w;
          const dx = x - cx;
          const dy0 = baseY - cy;

          // Dipole-like body displacement + Kutta circulation downwash
          const r2 = dx * dx + dy0 * dy0 + (chord * 0.24) * (chord * 0.24);
          const bodyPush = ((chord * 0.26) * (chord * 0.26) * dy0) / r2;
          const upwash = -circulation * Math.exp(-(dx * dx) / (chord * chord * 1.1)) * (1 / (1 + Math.abs(dy0) / 48));
          const downwash = dx > 0
            ? (circulation * 0.42) * (1 - Math.exp(-dx / (chord * 0.85))) * Math.exp(-(dy0 * dy0) / (110 * 110))
            : 0;

          // Wake oscillation behind trailing edge if approaching or past stall
          let wakeOsc = 0;
          if (stallFactor > 0.05 && dx > chord * 0.25 && dy0 < 22 && dy0 > -65) {
            const decay = Math.min(1, (dx - chord * 0.25) / 120);
            wakeOsc = Math.sin(dx * 0.055 - phase * 2.2 + i * 0.9) * (14 * stallFactor * decay);
          }

          const y = baseY + bodyPush * 1.35 + upwash * 0.35 + downwash * 0.5 + wakeOsc;

          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle = isNearCore ? 'rgba(88, 194, 207, 0.72)' : 'rgba(247, 249, 250, 0.26)';
        ctx.lineWidth = isNearCore ? 1.5 : 1.05;
        ctx.stroke();

        // Moving flow tracers along each streamline (dash pulses)
        const pulseCount = 3;
        for (let pIdx = 0; pIdx < pulseCount; pIdx++) {
          const px = ((phase * 38 + (pIdx * w) / pulseCount + i * 57) % w);
          const dx = px - cx;
          const dy0 = baseY - cy;
          const r2 = dx * dx + dy0 * dy0 + (chord * 0.24) * (chord * 0.24);
          const bodyPush = ((chord * 0.26) * (chord * 0.26) * dy0) / r2;
          const upwash = -circulation * Math.exp(-(dx * dx) / (chord * chord * 1.1)) * (1 / (1 + Math.abs(dy0) / 48));
          const downwash = dx > 0
            ? (circulation * 0.42) * (1 - Math.exp(-dx / (chord * 0.85))) * Math.exp(-(dy0 * dy0) / (110 * 110))
            : 0;
          const py = baseY + bodyPush * 1.35 + upwash * 0.35 + downwash * 0.5;

          ctx.fillStyle = isNearCore ? '#58c2cf' : 'rgba(247, 249, 250, 0.55)';
          ctx.beginPath();
          ctx.arc(px, py, isNearCore ? 2 : 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw rotated NACA 2412 airfoil body
      const { upper, lower } = buildAirfoilPath(chord);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(aoaRad);

      ctx.beginPath();
      upper.forEach((pt, idx) => {
        if (idx === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      for (let i = lower.length - 1; i >= 0; i--) {
        ctx.lineTo(lower[i].x, lower[i].y);
      }
      ctx.closePath();

      ctx.fillStyle = '#314854';
      ctx.fill();
      ctx.strokeStyle = '#f7f9fa';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Chord reference line inside airfoil
      ctx.strokeStyle = 'rgba(88, 194, 207, 0.55)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-0.35 * chord, 0);
      ctx.lineTo(0.65 * chord, 0);
      ctx.stroke();

      ctx.restore();
    };

    let lastTime = performance.now();
    const drawFrame = (now = performance.now()) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      if (isVisible && isPlaying) {
        renderStaticOrAnimated(dt);
      }
      if (isPlaying) {
        requestAnimationFrame(drawFrame);
      }
    };

    const onControlChange = () => {
      updateMetrics();
      renderStaticOrAnimated(0);
    };

    aoaSlider.addEventListener('input', onControlChange);
    speedSlider.addEventListener('input', onControlChange);

    updateMetrics();
    renderStaticOrAnimated(0);
    if (isPlaying) {
      requestAnimationFrame(drawFrame);
    }
  }

  /* --- Scroll Reveal Fallback (Only when CSS Scroll-Driven Animations unsupported) --- */
  initRevealFallback() {
    const supportsScrollDriven =
      typeof CSS !== 'undefined' &&
      CSS.supports &&
      CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (supportsScrollDriven || prefersReduced) return;

    const items = document.querySelectorAll('.reveal-item');
    if (!items.length) return;

    document.documentElement.classList.add('js-reveal-fallback');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-shown');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -4% 0px' }
    );

    items.forEach((el) => observer.observe(el));
  }
}

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    window.portfolioEngine = new PortfolioEngine();
  });
}
