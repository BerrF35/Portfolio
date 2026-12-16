/**
 * JAIJITESH SURYAPRAKASH: PORTFOLIO ENGINE
 * Quiet, exact client-side instruments across every layer of the stack.
 */

const AUTOBOT_LAYERS = [
  {
    group: 'Silicon foundation · Layer 1 of 12',
    title: 'Hardware abstraction',
    body: 'Isolates ESP32-WROOM-32 pin mappings, motor driver PWM channels, I2C peripherals, and quadrature encoder interrupts behind clean C++ interfaces so upper control and autonomy layers stay modular and testable.',
    hw: 'Boundary: Motor H-bridge PWM, optical quadrature encoders, QMI8658 6-axis IMU, INA219 power bus.'
  },
  {
    group: 'Control & link tier · Layer 2 of 12',
    title: 'Motion and PID control',
    body: 'Regulates left and right tracked drive velocities through closed-loop PID feedback paired with smooth acceleration trajectory profiling so turns and speed transitions remain predictable across changing floor friction.',
    hw: 'Inputs: Quadrature encoder velocity ticks, target linear and angular velocity commands.'
  },
  {
    group: 'Navigation tier · Layer 3 of 12',
    title: 'Navigation and odometry',
    body: 'Integrates differential track displacements and heading updates into continuous pose estimates (x, y, heading) so autonomous routines can track distance travelled and orientation relative to origin.',
    hw: 'Outputs: Continuous pose estimate feeding waypoint guidance and telemetry HUD.'
  },
  {
    group: 'Navigation tier · Layer 4 of 12',
    title: 'Sensor fusion and perception',
    body: 'Combines six-axis inertial data from the QMI8658 IMU with wheel odometry and INA219 bus voltage and current telemetry to stabilize heading estimates and observe electrical load under real drive conditions.',
    hw: 'Sensors: QMI8658 accelerometer and gyroscope, INA219 voltage and current telemetry.'
  },
  {
    group: 'Top tier · Layer 5 of 12',
    title: 'Behaviour arbitration',
    body: 'Resolves competing drive requests between manual operator commands, autonomous waypoint guidance, and protective overrides through explicit priority rules rather than tangled conditional flags.',
    hw: 'Role: Single point of authority selecting the active command vector.'
  },
  {
    group: 'Top tier · Layer 6 of 12',
    title: 'Mission execution',
    body: 'Tracks multi-step autonomous sequences as explicit state transitions (launch, transit, hold, return, and completion) so missions can pause, resume, or abort cleanly on command.',
    hw: 'Coordinates: Waypoint planner, behaviour arbiter, and operator state reporting.'
  },
  {
    group: 'Navigation tier · Layer 7 of 12',
    title: 'Waypoint planning',
    body: 'Converts ordered target coordinates into heading and speed references for the motion layer, managing arrival tolerances and smooth turn transitions between consecutive path segments.',
    hw: 'Interfaces: Browser HUD mission uploads and live odometry pose feedback.'
  },
  {
    group: 'Silicon foundation · Layer 8 of 12',
    title: 'Persistent configuration',
    body: 'Stores tunable PID gains, kinematics constants, sensor calibration offsets, and safety thresholds in non-volatile ESP32 storage so bench tuning survives power cycles without recompiling firmware.',
    hw: 'Storage: ESP32 non-volatile flash parameters with runtime validation.'
  },
  {
    group: 'Control & link tier · Layer 9 of 12',
    title: 'WebSocket communication',
    body: 'Streams live robot pose, velocity, inertial attitude, and INA219 power telemetry to the browser-based command HUD while accepting structured control and mission packets over a persistent socket.',
    hw: 'Transport: Persistent WebSocket messaging over local Wi-Fi.'
  },
  {
    group: 'Control & link tier · Layer 10 of 12',
    title: 'Event distribution',
    body: 'Decouples producers and consumers inside the firmware through typed internal events (mode switches, faults, mission progress, and telemetry ticks), avoiding brittle circular dependencies between subsystems.',
    hw: 'Pattern: Lightweight internal event bus across firmware modules.'
  },
  {
    group: 'Silicon foundation · Layer 11 of 12',
    title: 'Task scheduling',
    body: 'Separates time-sensitive motor control and sensor reads from Wi-Fi networking and WebSocket serialization across dedicated FreeRTOS tasks with clear stack budgets and priority ordering.',
    hw: 'Runtime: FreeRTOS dual-core task partitioning on ESP32-WROOM-32.'
  },
  {
    group: 'Top tier · Layer 12 of 12',
    title: 'Safety supervision',
    body: 'Monitors communication heartbeats, brownout or over-current conditions via INA219 telemetry, and unexpected state faults, cutting motor output cleanly into a safe stopped state whenever invariants break.',
    hw: 'Authority: Highest-priority failsafe override above manual and autonomous modes.'
  }
];

const HERO_STRATA = {
  surface: {
    text: 'Interactive financial dossiers, light-theme redesigns at Vaarta, and an 88.8% compressed 3D WebGL room.',
    href: '#experience',
    cta: 'Read Vaarta & 3D Room'
  },
  silicon: {
    text: 'Twelve-layer ESP32 FreeRTOS tracked rover (AutoBot) and Third Place ImpactX 3.0 Raspberry Pi edge inference.',
    href: '#proj-autobot',
    cta: 'Inspect hardware builds'
  },
  physics: {
    text: 'Reduced-order 3D aerodynamics sandbox paired with a voxelised CPU-reference D3Q19 Lattice Boltzmann CFD lab.',
    href: '#proj-windsim',
    cta: 'Open WindSim lab'
  },
  runtime: {
    text: 'Private Kotlin Android movement history (Atlas), local-first Python AI orchestration (Berry), and Windows WMI telemetry.',
    href: '#systems',
    cta: 'Explore personal systems'
  }
};

const ATLAS_SEGMENTS = {
  capture: 'Background foreground service adapts GPS and inertial sensor sampling rates to battery and movement state while logging tracking interruptions transparently.',
  classify: 'Transport-mode classification segments raw location fixes into distinct walking, cycling, and transit journeys stored locally in Room SQLite.',
  map: 'MapLibre renders private multi-day trajectories and editable historical journeys directly on-device without uploading personal routes to third-party servers.',
  export: 'Open portability built in from day one: export reconstructed journeys and raw tracks cleanly to GPX, GeoJSON, or CSV whenever needed.'
};

const BERRY_FLOWS = {
  shell: [
    'Receives task session in local FastAPI runtime and loads scoped workspace permissions.',
    'Runs local terminal and filesystem commands with deterministic stdout and stderr capture.',
    'Routes reasoning through local-first runtime with optional external model providers when configured.'
  ],
  browser: [
    'Dispatches structured DOM and navigation intents across Berry\'s dedicated browser automation relay.',
    'Validates page state snapshots and returns clean structured observations back to the local session.',
    'Logs session trace locally so multi-step browser tasks stay inspectable and reproducible.'
  ],
  memory: [
    'Indexes personal notes and project documents inside persistent local storage on the machine.',
    'Retrieves grounded context snippets alongside voice or text queries before model inference.',
    'Keeps personal memory local-first while letting the user choose local or external intelligence providers.'
  ]
};

export class PortfolioEngine {
  constructor() {
    this.toastTimer = null;
    this.init();
  }

  init() {
    this.initHeaderScroll();
    this.initChapterCrumb();
    this.initMobileMenu();
    this.initEmailCopy();
    this.initContactForm();
    this.initHeroStack();
    this.initVaartaDepthToggle();
    this.initAutoBotExplorer();
    this.initWindSimInstrument();
    this.initAtlasStrip();
    this.initBerryPipeline();
    this.initPerfmonDemo();
    this.initRevealFallback();
  }

  /* --- Quiet Header Shift on Scroll --- */
  initHeaderScroll() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    const update = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
  }

  /* --- Live Chapter Reading Breadcrumb --- */
  initChapterCrumb() {
    const crumb = document.getElementById('chapterCrumb');
    const chapters = document.querySelectorAll('section[data-chapter]');
    if (!crumb || !chapters.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (!visible) return;
        const name = visible.target.getAttribute('data-chapter');
        if (!name || name === 'Intro') {
          crumb.classList.remove('is-active');
        } else {
          crumb.textContent = `\u00B7  ${name}`;
          crumb.classList.add('is-active');
        }
      },
      { threshold: [0.15, 0.35, 0.6], rootMargin: '-12% 0px -45% 0px' }
    );

    chapters.forEach((sec) => observer.observe(sec));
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
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));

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

  /* --- Toast Notification --- */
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

  /* --- Email Copy --- */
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

  /* --- Prologue Interactive 4-Stratum Stack Cutaway --- */
  initHeroStack() {
    const container = document.getElementById('heroStack');
    const canvas = document.getElementById('heroStackCanvas');
    const readout = document.getElementById('stackReadoutText');
    const jumpLink = document.getElementById('stackJumpLink');
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const buttons = Array.from(container.querySelectorAll('.stratum-btn'));
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let activeKey = 'surface';
    let isVisible = true;
    let t = 0;

    const obs = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    }, { threshold: 0.05 });
    obs.observe(canvas);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(260, Math.floor(canvas.parentElement.clientWidth));
      const height = 185;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      canvas.dataset.cssWidth = String(width);
      canvas.dataset.cssHeight = String(height);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const selectStratum = (key) => {
      const info = HERO_STRATA[key];
      if (!info) return;
      activeKey = key;
      buttons.forEach((btn) => {
        btn.setAttribute('aria-selected', String(btn.dataset.stratum === key));
      });
      if (readout) readout.textContent = info.text;
      if (jumpLink) {
        jumpLink.setAttribute('href', info.href);
        jumpLink.textContent = info.cta;
      }
      renderSchematic(0);
    };

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => selectStratum(btn.dataset.stratum));
      btn.addEventListener('mouseenter', () => selectStratum(btn.dataset.stratum));
    });

    const renderSchematic = (dt) => {
      const w = parseFloat(canvas.dataset.cssWidth) || 500;
      const h = parseFloat(canvas.dataset.cssHeight) || 185;
      t += dt;

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#283c46';
      ctx.fillRect(0, 0, w, h);

      // Quiet architectural coordinate reference ticks
      ctx.fillStyle = 'rgba(247, 249, 250, 0.14)';
      for (let gx = 28; gx < w; gx += 36) {
        for (let gy = 24; gy < h; gy += 36) {
          ctx.fillRect(gx, gy, 1.5, 1.5);
        }
      }

      if (activeKey === 'surface') {
        // Orthographic layered UI planes & isometric 3D viewport frame
        const drift = prefersReduced ? 0 : Math.sin(t * 1.4) * 5;
        const cx = w * 0.5;
        const cy = h * 0.52;

        // Back plane (landing composition)
        ctx.strokeStyle = 'rgba(247, 249, 250, 0.28)';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(cx - 150, cy - 52, 130, 96);
        ctx.fillStyle = 'rgba(247, 249, 250, 0.08)';
        ctx.fillRect(cx - 138, cy - 38, 62, 10);
        ctx.fillRect(cx - 138, cy - 20, 102, 48);

        // Foreground elevated interactive window plane
        ctx.fillStyle = '#1f3038';
        ctx.fillRect(cx - 20 + drift, cy - 58, 168, 110);
        ctx.strokeStyle = '#58c2cf';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(cx - 20 + drift, cy - 58, 168, 110);

        // Isometric wireframe cube inside 3D Room window
        const ix = cx + 64 + drift;
        const iy = cy - 2;
        const s = 26;
        ctx.strokeStyle = '#f7f9fa';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(ix, iy - s);
        ctx.lineTo(ix + s * 0.9, iy - s * 0.45);
        ctx.lineTo(ix + s * 0.9, iy + s * 0.55);
        ctx.lineTo(ix, iy + s);
        ctx.lineTo(ix - s * 0.9, iy + s * 0.55);
        ctx.lineTo(ix - s * 0.9, iy - s * 0.45);
        ctx.closePath();
        ctx.moveTo(ix, iy);
        ctx.lineTo(ix, iy + s);
        ctx.moveTo(ix, iy);
        ctx.lineTo(ix + s * 0.9, iy - s * 0.45);
        ctx.moveTo(ix, iy);
        ctx.lineTo(ix - s * 0.9, iy - s * 0.45);
        ctx.stroke();
      } else if (activeKey === 'silicon') {
        // Differential-drive tracked chassis schematic & closed-loop PID pulse trace
        const cx = w * 0.3;
        const cy = h * 0.52;
        const treadShift = prefersReduced ? 0 : (t * 28) % 12;

        // Chassis body
        ctx.fillStyle = '#1f3038';
        ctx.strokeStyle = '#f7f9fa';
        ctx.lineWidth = 1.4;
        ctx.fillRect(cx - 46, cy - 34, 92, 68);
        ctx.strokeRect(cx - 46, cy - 34, 92, 68);

        // Top and bottom rubber tracks
        ctx.strokeStyle = '#58c2cf';
        ctx.strokeRect(cx - 58, cy - 48, 116, 14);
        ctx.strokeRect(cx - 58, cy + 34, 116, 14);
        for (let tx = -54 + treadShift; tx < 56; tx += 12) {
          ctx.beginPath();
          ctx.moveTo(cx + tx, cy - 48);
          ctx.lineTo(cx + tx, cy - 34);
          ctx.moveTo(cx + tx, cy + 34);
          ctx.lineTo(cx + tx, cy + 48);
          ctx.stroke();
        }

        // Right side: damped closed-loop response curve
        const gx = w * 0.54;
        const gw = w * 0.38;
        const setY = h * 0.38;
        ctx.strokeStyle = 'rgba(247, 249, 250, 0.25)';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(gx, setY);
        ctx.lineTo(gx + gw, setY);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = '#58c2cf';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        for (let i = 0; i <= 70; i++) {
          const u = i / 70;
          const x = gx + u * gw;
          const phaseOffset = prefersReduced ? 0 : Math.sin(t * 1.2) * 0.12;
          const y = setY + Math.exp(-u * 4.2) * Math.cos(u * 13 - phaseOffset) * 44;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      } else if (activeKey === 'physics') {
        // Laminar flow lines curving cleanly over cambered foil
        const cx = w * 0.48;
        const cy = h * 0.54;
        for (let i = 0; i < 9; i++) {
          const norm = (i / 8) * 2 - 1;
          const baseY = cy + norm * 66;
          ctx.beginPath();
          for (let s = 0; s <= 64; s++) {
            const x = (s / 64) * w;
            const dx = x - cx;
            const dy = baseY - cy;
            const push = (1400 * dy) / (dx * dx + dy * dy + 1600);
            const y = baseY + push * 1.4 - 11 * Math.exp(-(dx * dx) / 7200) * (1 / (1 + Math.abs(dy) / 30));
            if (s === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = Math.abs(norm) < 0.4 ? '#58c2cf' : 'rgba(247, 249, 250, 0.28)';
          ctx.lineWidth = Math.abs(norm) < 0.4 ? 1.5 : 1;
          ctx.stroke();
        }

        // Cambered airfoil silhouette
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(0.11);
        ctx.beginPath();
        ctx.moveTo(-58, 0);
        ctx.bezierCurveTo(-24, -20, 26, -12, 62, 2);
        ctx.bezierCurveTo(24, 9, -24, 11, -58, 0);
        ctx.fillStyle = '#1f3038';
        ctx.fill();
        ctx.strokeStyle = '#f7f9fa';
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.restore();
      } else {
        // Personal OS: Atlas topographic path + Berry/PerfMon local bus nodes
        const pts = [
          { x: w * 0.12, y: h * 0.68 },
          { x: w * 0.28, y: h * 0.44 },
          { x: w * 0.46, y: h * 0.56 },
          { x: w * 0.66, y: h * 0.34 },
          { x: w * 0.86, y: h * 0.48 }
        ];

        ctx.strokeStyle = '#58c2cf';
        ctx.lineWidth = 2;
        ctx.beginPath();
        pts.forEach((p, idx) => {
          if (idx === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        });
        ctx.stroke();

        pts.forEach((p, idx) => {
          ctx.fillStyle = idx === 2 ? '#58c2cf' : '#f7f9fa';
          ctx.beginPath();
          ctx.arc(p.x, p.y, idx === 2 ? 5.5 : 3.5, 0, Math.PI * 2);
          ctx.fill();
        });

        // Subtle pulse traveling along route
        if (!prefersReduced) {
          const seg = (t * 0.55) % (pts.length - 1);
          const i = Math.floor(seg);
          const f = seg - i;
          const px = pts[i].x + (pts[i + 1].x - pts[i].x) * f;
          const py = pts[i].y + (pts[i + 1].y - pts[i].y) * f;
          ctx.strokeStyle = '#f7f9fa';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(px, py, 8, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    };

    let last = performance.now();
    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (isVisible && !prefersReduced) {
        renderSchematic(dt);
      }
      requestAnimationFrame(loop);
    };

    renderSchematic(0);
    if (!prefersReduced) requestAnimationFrame(loop);
  }

  /* --- Vaarta Know More Depth Toggle --- */
  initVaartaDepthToggle() {
    const group = document.getElementById('vaartaDepthToggle');
    if (!group) return;

    const buttons = Array.from(group.querySelectorAll('.depth-btn'));
    const panels = Array.from(document.querySelectorAll('[data-depth-panel]'));

    const setDepth = (mode) => {
      const detailed = mode === 'detailed';
      buttons.forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.dataset.depth === mode));
      });
      panels.forEach((panel) => {
        panel.hidden = !detailed;
      });
    };

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => setDepth(btn.dataset.depth));
    });
  }

  /* --- AutoBot 12-Layer Firmware Architecture Inspector --- */
  initAutoBotExplorer() {
    const container = document.getElementById('autobotExplorer');
    if (!container) return;

    const buttons = Array.from(container.querySelectorAll('.layer-chip'));
    const groupEl = document.getElementById('archLayerGroup');
    const titleEl = document.getElementById('archLayerTitle');
    const bodyEl = document.getElementById('archLayerBody');
    const hwEl = document.getElementById('archLayerHw');
    if (!buttons.length || !groupEl || !titleEl || !bodyEl || !hwEl) return;

    const selectLayer = (layerIdx) => {
      const layer = AUTOBOT_LAYERS[layerIdx];
      if (!layer) return;

      buttons.forEach((btn) => {
        const selected = Number(btn.dataset.layer) === layerIdx;
        btn.setAttribute('aria-selected', String(selected));
        btn.tabIndex = selected ? 0 : -1;
      });

      groupEl.textContent = layer.group;
      titleEl.textContent = layer.title;
      bodyEl.textContent = layer.body;
      hwEl.textContent = layer.hw;
    };

    buttons.forEach((btn, pos) => {
      const idx = Number(btn.dataset.layer);
      btn.tabIndex = idx === 0 ? 0 : -1;
      btn.addEventListener('click', () => selectLayer(idx));
      btn.addEventListener('keydown', (event) => {
        let nextPos = null;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
          nextPos = (pos + 1) % buttons.length;
        } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
          nextPos = (pos - 1 + buttons.length) % buttons.length;
        }
        if (nextPos !== null) {
          event.preventDefault();
          selectLayer(Number(buttons[nextPos].dataset.layer));
          buttons[nextPos].focus();
        }
      });
    });
  }

  /* --- WindSim Dual-Airfoil Interactive Flow Instrument --- */
  initWindSimInstrument() {
    const canvas = document.getElementById('windsimLabCanvas');
    const aoaSlider = document.getElementById('aoaSlider');
    const speedSlider = document.getElementById('speedSlider');
    const aoaOutput = document.getElementById('aoaOutput');
    const speedOutput = document.getElementById('speedOutput');
    const clReadout = document.getElementById('clReadout');
    const cdReadout = document.getElementById('cdReadout');
    const ldReadout = document.getElementById('ldReadout');
    const regimeReadout = document.getElementById('regimeReadout');
    const toggleBtn = document.getElementById('windsimToggleBtn');
    const profileBtns = Array.from(document.querySelectorAll('.profile-btn'));

    if (!canvas || !aoaSlider || !speedSlider) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let isPlaying = !prefersReducedMotion;
    let isVisible = true;
    let profile = '2412';
    let phase = 0;

    if (toggleBtn) {
      toggleBtn.textContent = isPlaying ? 'Pause flow' : 'Play flow';
      toggleBtn.addEventListener('click', () => {
        isPlaying = !isPlaying;
        toggleBtn.textContent = isPlaying ? 'Pause flow' : 'Play flow';
        if (isPlaying) drawFrame();
      });
    }

    profileBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        profile = btn.dataset.profile || '2412';
        profileBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        updateMetrics();
        renderFlow(0);
      });
    });

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    }, { threshold: 0.05 });
    observer.observe(canvas);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(300, Math.floor(canvas.parentElement.getBoundingClientRect().width));
      const height = 270;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      canvas.dataset.cssWidth = String(width);
      canvas.dataset.cssHeight = String(height);
    };
    resize();
    window.addEventListener('resize', () => {
      resize();
      renderFlow(0);
    }, { passive: true });

    const computeAero = (aoaDeg) => {
      const cambered = profile === '2412';
      const zeroLiftDeg = cambered ? -2.1 : 0.0;
      const stallStart = cambered ? 12.0 : 11.2;
      const effRad = ((aoaDeg - zeroLiftDeg) * Math.PI) / 180;

      let cl = 2 * Math.PI * Math.sin(effRad);
      let stallFactor = 0;
      let regime = 'Attached';

      if (aoaDeg > stallStart) {
        stallFactor = Math.min(1, (aoaDeg - stallStart) / 4.5);
        cl = cl * (1 - 0.52 * stallFactor);
        regime = stallFactor > 0.35 ? 'Separated wake' : 'Near stall';
      } else if (aoaDeg > 9.5) {
        regime = 'High lift';
      }

      const cd0 = cambered ? 0.014 : 0.011;
      const cdInduced = (cl * cl) / (Math.PI * 7.5 * 0.82);
      const cdSeparation = stallFactor * stallFactor * 0.14;
      const cd = cd0 + cdInduced + cdSeparation;
      const ld = cd > 0.001 ? cl / cd : 0;

      return { cl, cd, ld, stallFactor, regime };
    };

    const updateMetrics = () => {
      const aoa = parseFloat(aoaSlider.value);
      const speed = parseFloat(speedSlider.value);
      const { cl, cd, ld, regime } = computeAero(aoa);

      if (aoaOutput) aoaOutput.textContent = `${aoa.toFixed(1)}\u00B0`;
      if (speedOutput) speedOutput.textContent = `${speed.toFixed(0)} m\u00B7s\u207B\u00B9`;
      if (clReadout) clReadout.textContent = cl.toFixed(2);
      if (cdReadout) cdReadout.textContent = cd.toFixed(3);
      if (ldReadout) ldReadout.textContent = ld.toFixed(1);
      if (regimeReadout) {
        regimeReadout.textContent = regime;
        regimeReadout.classList.toggle('is-stall', regime === 'Separated wake');
      }
    };

    const buildAirfoilPath = (chord) => {
      const upper = [];
      const lower = [];
      const m = profile === '2412' ? 0.025 : 0.0;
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
        if (m > 0) {
          if (x < p) {
            yc = (m / (p * p)) * (2 * p * x - x * x);
            dyc = (2 * m / (p * p)) * (p - x);
          } else {
            yc = (m / ((1 - p) * (1 - p))) * ((1 - 2 * p) + 2 * p * x - x * x);
            dyc = (2 * m / ((1 - p) * (1 - p))) * (p - x);
          }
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

    const renderFlow = (dt) => {
      const w = parseFloat(canvas.dataset.cssWidth) || 800;
      const h = parseFloat(canvas.dataset.cssHeight) || 270;
      const aoa = parseFloat(aoaSlider.value);
      const speed = parseFloat(speedSlider.value);
      const { cl, stallFactor } = computeAero(aoa);

      phase += dt * (speed * 0.045);

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#1f3038';
      ctx.fillRect(0, 0, w, h);

      const cx = w * 0.44;
      const cy = h * 0.53;
      const chord = Math.min(240, w * 0.34);
      const aoaRad = (aoa * Math.PI) / 180;

      ctx.strokeStyle = 'rgba(247, 249, 250, 0.08)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.moveTo(20, cy);
      ctx.lineTo(w - 20, cy);
      ctx.stroke();
      ctx.setLineDash([]);

      const lineCount = 13;
      const circulation = cl * 24;

      for (let i = 0; i < lineCount; i++) {
        const norm = (i / (lineCount - 1)) * 2 - 1;
        const baseY = cy + norm * (h * 0.4);
        const isNearCore = Math.abs(norm) < 0.38;

        ctx.beginPath();
        const segs = 90;
        for (let s = 0; s <= segs; s++) {
          const x = (s / segs) * w;
          const dx = x - cx;
          const dy0 = baseY - cy;
          const r2 = dx * dx + dy0 * dy0 + (chord * 0.24) * (chord * 0.24);
          const bodyPush = ((chord * 0.26) * (chord * 0.26) * dy0) / r2;
          const upwash = -circulation * Math.exp(-(dx * dx) / (chord * chord * 1.1)) * (1 / (1 + Math.abs(dy0) / 48));
          const downwash = dx > 0
            ? (circulation * 0.42) * (1 - Math.exp(-dx / (chord * 0.85))) * Math.exp(-(dy0 * dy0) / (110 * 110))
            : 0;

          let wakeOsc = 0;
          if (stallFactor > 0.05 && dx > chord * 0.25 && dy0 < 22 && dy0 > -65) {
            const decay = Math.min(1, (dx - chord * 0.25) / 120);
            wakeOsc = Math.sin(dx * 0.055 - phase * 2.2 + i * 0.9) * (14 * stallFactor * decay);
          }

          const y = baseY + bodyPush * 1.35 + upwash * 0.35 + downwash * 0.5 + wakeOsc;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle = isNearCore ? 'rgba(88, 194, 207, 0.74)' : 'rgba(247, 249, 250, 0.26)';
        ctx.lineWidth = isNearCore ? 1.5 : 1.05;
        ctx.stroke();

        for (let pIdx = 0; pIdx < 3; pIdx++) {
          const px = (phase * 38 + (pIdx * w) / 3 + i * 57) % w;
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

      ctx.fillStyle = '#324a56';
      ctx.fill();
      ctx.strokeStyle = '#f7f9fa';
      ctx.lineWidth = 1.6;
      ctx.stroke();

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
        renderFlow(dt);
      }
      if (isPlaying) requestAnimationFrame(drawFrame);
    };

    const onControlChange = () => {
      updateMetrics();
      renderFlow(0);
    };

    aoaSlider.addEventListener('input', onControlChange);
    speedSlider.addEventListener('input', onControlChange);

    updateMetrics();
    renderFlow(0);
    if (isPlaying) requestAnimationFrame(drawFrame);
  }

  /* --- Atlas Journey Reconstruction Strip --- */
  initAtlasStrip() {
    const strip = document.getElementById('atlasStrip');
    const detail = document.getElementById('atlasSegText');
    if (!strip || !detail) return;

    const buttons = Array.from(strip.querySelectorAll('.segment-btn'));
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.seg;
        if (!ATLAS_SEGMENTS[key]) return;
        buttons.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
        detail.textContent = ATLAS_SEGMENTS[key];
      });
    });
  }

  /* --- Berry Local-First Runtime Pipeline Inspector --- */
  initBerryPipeline() {
    const controls = document.getElementById('berryControls');
    const s1 = document.getElementById('berryStep1');
    const s2 = document.getElementById('berryStep2');
    const s3 = document.getElementById('berryStep3');
    if (!controls || !s1 || !s2 || !s3) return;

    const tabs = Array.from(controls.querySelectorAll('.wb-tab'));
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const steps = BERRY_FLOWS[tab.dataset.berry];
        if (!steps) return;
        tabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
        s1.textContent = steps[0];
        s2.textContent = steps[1];
        s3.textContent = steps[2];
      });
    });
  }

  /* --- Performance Monitor Telemetry Mode Inspector --- */
  initPerfmonDemo() {
    const controls = document.getElementById('perfmonControls');
    const canvas = document.getElementById('perfmonCanvas');
    const cpuEl = document.getElementById('pmCpu');
    const memEl = document.getElementById('pmMem');
    const tempEl = document.getElementById('pmTemp');
    const noteEl = document.getElementById('pmSourceNote');
    if (!controls || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let mode = 'native';
    const buttons = Array.from(controls.querySelectorAll('.wb-tab'));

    const nativeSeries = [28, 31, 35, 33, 39, 44, 41, 37, 35, 38, 36, 33, 34, 36, 34];
    const fallbackSeries = [40, 40, 42, 42, 41, 41, 43, 43, 42, 42, 41, 41, 42, 42, 42];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(240, Math.floor(canvas.parentElement.clientWidth));
      const height = 120;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      canvas.dataset.cssWidth = String(width);
      canvas.dataset.cssHeight = String(height);
    };

    const drawChart = () => {
      const w = parseFloat(canvas.dataset.cssWidth) || 440;
      const h = parseFloat(canvas.dataset.cssHeight) || 120;
      const data = mode === 'native' ? nativeSeries : fallbackSeries;

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#1f3038';
      ctx.fillRect(0, 0, w, h);

      // Subtle reference horizontal lines
      ctx.strokeStyle = 'rgba(247, 249, 250, 0.1)';
      ctx.lineWidth = 1;
      [0.25, 0.5, 0.75].forEach((f) => {
        ctx.beginPath();
        ctx.moveTo(0, h * f);
        ctx.lineTo(w, h * f);
        ctx.stroke();
      });

      // Data path
      ctx.beginPath();
      const stepX = w / (data.length - 1);
      data.forEach((val, idx) => {
        const x = idx * stepX;
        const y = h - (val / 100) * (h - 24) - 12;
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = mode === 'native' ? '#58c2cf' : '#b6c5cc';
      ctx.lineWidth = 2;
      if (mode === 'fallback') ctx.setLineDash([5, 5]);
      ctx.stroke();
      ctx.setLineDash([]);
    };

    const setMode = (nextMode) => {
      mode = nextMode;
      buttons.forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.mode === nextMode)));
      if (nextMode === 'native') {
        if (cpuEl) cpuEl.textContent = '34%';
        if (memEl) memEl.textContent = '11.4 GB';
        if (tempEl) tempEl.textContent = '58\u00B0C';
        if (noteEl) noteEl.textContent = 'Illustrative preview: reads Windows WMI and CIM counters directly where exposed by host hardware.';
      } else {
        if (cpuEl) cpuEl.textContent = '~42%';
        if (memEl) memEl.textContent = '11.4 GB';
        if (tempEl) tempEl.textContent = 'Estimated';
        if (noteEl) noteEl.textContent = 'Honest fallback state: clearly marks restricted or unavailable hardware sensors instead of fabricating precision.';
      }
      drawChart();
    };

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => setMode(btn.dataset.mode));
    });

    resize();
    drawChart();
    window.addEventListener('resize', () => {
      resize();
      drawChart();
    }, { passive: true });
  }

  /* --- Scroll Reveal Fallback --- */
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
