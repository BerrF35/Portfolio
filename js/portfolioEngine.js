/**
 * JAIJITESH SURYAPRAKASH: PORTFOLIO ENGINE (v8.0.0)
 * Purposeful mechanical motion, schematic X-Ray inspection, top-layer Command Palette,
 * procedural tactile audio, and live engineering instruments. Zero framework dependencies.
 */

const AUTOBOT_LAYERS = [
  {
    group: 'Silicon foundation \u00B7 Layer 1 of 12',
    title: 'Hardware abstraction',
    body: 'Isolates ESP32-WROOM-32 pin mappings, motor driver PWM channels, I2C peripherals, and quadrature encoder interrupts behind clean C++ interfaces so upper control and autonomy layers stay modular and testable.',
    hw: 'Boundary: Motor H-bridge PWM, optical quadrature encoders, QMI8658 6-axis IMU, INA219 power bus.'
  },
  {
    group: 'Control & link tier \u00B7 Layer 2 of 12',
    title: 'Motion and PID control',
    body: 'Regulates left and right tracked drive velocities through closed-loop PID feedback paired with smooth acceleration trajectory profiling so turns and speed transitions remain predictable across changing floor friction.',
    hw: 'Inputs: Quadrature encoder velocity ticks, target linear and angular velocity commands.'
  },
  {
    group: 'Navigation tier \u00B7 Layer 3 of 12',
    title: 'Navigation and odometry',
    body: 'Integrates differential track displacements and heading updates into continuous pose estimates (x, y, heading) so autonomous routines can track distance travelled and orientation relative to origin.',
    hw: 'Outputs: Continuous pose estimate feeding waypoint guidance and telemetry HUD.'
  },
  {
    group: 'Navigation tier \u00B7 Layer 4 of 12',
    title: 'Sensor fusion and perception',
    body: 'Combines six-axis inertial data from the QMI8658 IMU with wheel odometry and INA219 bus voltage and current telemetry to stabilize heading estimates and observe electrical load under real drive conditions.',
    hw: 'Sensors: QMI8658 accelerometer and gyroscope, INA219 voltage and current telemetry.'
  },
  {
    group: 'Top tier \u00B7 Layer 5 of 12',
    title: 'Behaviour arbitration',
    body: 'Resolves competing drive requests between manual operator commands, autonomous waypoint guidance, and protective overrides through explicit priority rules rather than tangled conditional flags.',
    hw: 'Role: Single point of authority selecting the active command vector.'
  },
  {
    group: 'Top tier \u00B7 Layer 6 of 12',
    title: 'Mission execution',
    body: 'Tracks multi-step autonomous sequences as explicit state transitions (launch, transit, hold, return, and completion) so missions can pause, resume, or abort cleanly on command.',
    hw: 'Coordinates: Waypoint planner, behaviour arbiter, and operator state reporting.'
  },
  {
    group: 'Navigation tier \u00B7 Layer 7 of 12',
    title: 'Waypoint planning',
    body: 'Converts ordered target coordinates into heading and speed references for the motion layer, managing arrival tolerances and smooth turn transitions between consecutive path segments.',
    hw: 'Interfaces: Browser HUD mission uploads and live odometry pose feedback.'
  },
  {
    group: 'Silicon foundation \u00B7 Layer 8 of 12',
    title: 'Persistent configuration',
    body: 'Stores tunable PID gains, kinematics constants, sensor calibration offsets, and safety thresholds in non-volatile ESP32 storage so bench tuning survives power cycles without recompiling firmware.',
    hw: 'Storage: ESP32 non-volatile flash parameters with runtime validation.'
  },
  {
    group: 'Control & link tier \u00B7 Layer 9 of 12',
    title: 'WebSocket communication',
    body: 'Streams live robot pose, velocity, inertial attitude, and INA219 power telemetry to the browser-based command HUD while accepting structured control and mission packets over a persistent socket.',
    hw: 'Transport: Persistent WebSocket messaging over local Wi-Fi.'
  },
  {
    group: 'Control & link tier \u00B7 Layer 10 of 12',
    title: 'Event distribution',
    body: 'Decouples producers and consumers inside the firmware through typed internal events (mode switches, faults, mission progress, and telemetry ticks), avoiding brittle circular dependencies between subsystems.',
    hw: 'Pattern: Lightweight internal event bus across firmware modules.'
  },
  {
    group: 'Silicon foundation \u00B7 Layer 11 of 12',
    title: 'Task scheduling',
    body: 'Separates time-sensitive motor control and sensor reads from Wi-Fi networking and WebSocket serialization across dedicated FreeRTOS tasks with clear stack budgets and priority ordering.',
    hw: 'Runtime: FreeRTOS dual-core task partitioning on ESP32-WROOM-32.'
  },
  {
    group: 'Top tier \u00B7 Layer 12 of 12',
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

/**
 * Zero-asset procedural tactile audio (muted by default, opt-in via Command Palette).
 */
class TactileAudio {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    try {
      this.enabled = sessionStorage.getItem('portfolio_sound') === 'on';
    } catch (_) {
      this.enabled = false;
    }
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setEnabled(next) {
    this.enabled = Boolean(next);
    try {
      sessionStorage.setItem('portfolio_sound', this.enabled ? 'on' : 'off');
    } catch (_) {
      // Ignore private browsing storage restrictions
    }
    if (this.enabled) {
      this.playDetent(720);
    }
  }

  playTick(freq = 920) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.45, now + 0.02);

    gain.gain.setValueAtTime(0.035, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.025);
  }

  playDetent(freq = 640) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.62, now + 0.032);

    gain.gain.setValueAtTime(0.045, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.036);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.04);
  }

  playRelay(entering) {
    if (!this.enabled) return;
    this.playDetent(entering ? 520 : 680);
    setTimeout(() => this.playTick(entering ? 860 : 480), 48);
  }
}

function isEditableTarget(el) {
  if (!el) return false;
  const tag = el.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
}

function supportsTopLayerExit() {
  return (
    typeof CSS !== 'undefined' &&
    typeof CSS.supports === 'function' &&
    CSS.supports('transition-behavior', 'allow-discrete') &&
    CSS.supports('transition-property', 'overlay')
  );
}

export class PortfolioEngine {
  constructor() {
    this.toastTimer = null;
    this.audio = new TactileAudio();
    this.prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.xrayActive = false;
    this.xrayRaf = null;
    this.cmdDialog = null;
    this.openCommandPalette = null;
    this.toggleXray = null;
    this.init();
  }

  init() {
    this.logConsoleSignature();
    this.initAdaptiveHeader();
    this.initDepthGaugeFallback();
    this.initChapterCrumb();
    this.initMobileMenu();
    this.initXrayMode();
    this.initCommandPalette();
    this.initGlobalShortcuts();
    this.initChoreographedReveals();
    this.initRollingFigures();
    this.initHandleFlip();
    this.initWorldlineEasterEgg();
    this.initEmailCopy();
    this.initContactForm();
    this.initHeroStack();
    this.initVaartaDepthToggle();
    this.initAutoBotExplorer();
    this.initPidTuner();
    this.initWindSimInstrument();
    this.initAtlasStrip();
    this.initBerryPipeline();
    this.initPerfmonDemo();
  }

  /* --- Quiet Greeting for Engineers Inspecting DevTools --- */
  logConsoleSignature() {
    try {
      console.log(
        '%cJaijitesh Suryaprakash (Berry)%c  VIT Vellore \u00B7 Press X for Schematic X-Ray mode, Ctrl+K for Command Palette.',
        'background:#1f3038;color:#58c2cf;padding:3px 7px;font-weight:600;',
        'color:#526168;padding:3px 0;'
      );
    } catch (_) {
      // Ignore environments without styled console
    }
  }

  /* --- Chapter-Adaptive Sticky Header (Light Frost <-> Deep Slate) --- */
  initAdaptiveHeader() {
    const header = document.getElementById('siteHeader') || document.querySelector('.site-header');
    if (!header) return;

    const themedSections = Array.from(document.querySelectorAll('section[data-theme]'));
    let ticking = false;

    const update = () => {
      ticking = false;
      header.classList.toggle('is-scrolled', window.scrollY > 24);

      if (this.xrayActive) {
        header.classList.remove('is-dark-chapter');
        return;
      }

      if (!themedSections.length) return;
      const probeY = Math.min(44, Math.max(20, header.offsetHeight * 0.55));
      let darkUnderHeader = false;

      for (const sec of themedSections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          darkUnderHeader = sec.dataset.theme === 'dark';
          break;
        }
      }

      header.classList.toggle('is-dark-chapter', darkUnderHeader);
    };

    const schedule = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    this.refreshAdaptiveHeader = update;
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
  }

  /* --- Scroll-Driven Depth Gauge Fallback (for browsers without scroll() timeline) --- */
  initDepthGaugeFallback() {
    const bar = document.getElementById('depthGaugeBar');
    if (!bar) return;

    const supportsScrollTimeline =
      typeof CSS !== 'undefined' &&
      typeof CSS.supports === 'function' &&
      CSS.supports('animation-timeline: scroll()');

    if (supportsScrollTimeline && !this.prefersReduced) return;

    const updateGauge = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    updateGauge();
    window.addEventListener('scroll', updateGauge, { passive: true });
    window.addEventListener('resize', updateGauge, { passive: true });
  }

  /* --- Live Chapter Reading Breadcrumb --- */
  initChapterCrumb() {
    const crumb = document.getElementById('chapterCrumb');
    const chapters = Array.from(document.querySelectorAll('section[data-chapter]'));
    if (!crumb || !chapters.length) return;

    const navLinks = Array.from(document.querySelectorAll('.nav-list a[href^="#"]'));

    const setActiveChapter = (sec) => {
      const name = sec.getAttribute('data-chapter');
      if (!name || name === 'Intro') {
        crumb.classList.remove('is-active');
      } else {
        crumb.textContent = `\u00B7  ${name}`;
        crumb.classList.add('is-active');
      }

      const id = sec.id;
      navLinks.forEach((link) => {
        const href = link.getAttribute('href');
        const matches =
          (href === '#experience' && id === 'experience') ||
          (href === '#proj-room3d' && (id === 'proj-room3d' || id === 'proj-autobot' || id === 'proj-windsim' || id === 'systems')) ||
          (href === '#recognition' && id === 'recognition');
        link.classList.toggle('is-active', matches);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveChapter(visible.target);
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
      this.audio.playTick(opening ? 760 : 540);
    };

    btn.addEventListener('click', toggleMenu);
    nav.querySelectorAll('a, button').forEach((el) => el.addEventListener('click', closeMenu));

    window.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        closeMenu();
        btn.focus();
      }
    });

    window.addEventListener(
      'resize',
      () => {
        if (window.innerWidth > 960 && nav.classList.contains('is-open')) {
          closeMenu();
        }
      },
      { passive: true }
    );
  }

  /* --- Schematic X-Ray Mode + Circular Aperture View Transition + Live HUD --- */
  initXrayMode() {
    const root = document.documentElement;
    const toggleBtn = document.getElementById('xrayToggleBtn');
    const exitBtn = document.getElementById('xrayExitBtn');
    const statsEl = document.getElementById('xrayStats');
    const themeMeta = document.querySelector('meta[name="theme-color"]');

    let frameCount = 0;
    let lastSample = performance.now();
    let fps = 60;

    const renderHudStats = () => {
      if (!statsEl) return;
      const domCount = document.getElementsByTagName('*').length;
      statsEl.textContent = `${window.innerWidth} x ${window.innerHeight} \u00B7 ${domCount} nodes \u00B7 ${fps} fps \u00B7 0 KB framework`;
    };

    const startHudTelemetry = () => {
      if (this.xrayRaf) return;
      frameCount = 0;
      lastSample = performance.now();
      renderHudStats();

      const tick = (now) => {
        if (!this.xrayActive) {
          this.xrayRaf = null;
          return;
        }
        frameCount += 1;
        const elapsed = now - lastSample;
        if (elapsed >= 600) {
          fps = Math.min(120, Math.max(1, Math.round((frameCount * 1000) / elapsed)));
          frameCount = 0;
          lastSample = now;
          renderHudStats();
        }
        this.xrayRaf = requestAnimationFrame(tick);
      };
      this.xrayRaf = requestAnimationFrame(tick);
    };

    const stopHudTelemetry = () => {
      if (this.xrayRaf) {
        cancelAnimationFrame(this.xrayRaf);
        this.xrayRaf = null;
      }
    };

    const applyXray = (next, silent = false) => {
      this.xrayActive = Boolean(next);
      root.classList.toggle('xray-mode', this.xrayActive);
      if (toggleBtn) toggleBtn.setAttribute('aria-pressed', String(this.xrayActive));
      if (themeMeta) themeMeta.setAttribute('content', this.xrayActive ? '#131f25' : '#f7f9fa');

      try {
        sessionStorage.setItem('portfolio_xray', this.xrayActive ? 'on' : 'off');
      } catch (_) {
        // Ignore storage restrictions
      }

      if (this.xrayActive) {
        startHudTelemetry();
      } else {
        stopHudTelemetry();
      }

      if (this.refreshAdaptiveHeader) {
        this.refreshAdaptiveHeader();
      }

      if (!silent) {
        this.audio.playRelay(this.xrayActive);
      }
    };

    const setTransitionOrigin = (originEvent) => {
      let x = window.innerWidth * 0.85;
      let y = 34;

      if (originEvent && typeof originEvent.clientX === 'number' && (originEvent.clientX > 0 || originEvent.clientY > 0)) {
        x = originEvent.clientX;
        y = originEvent.clientY;
      } else if (toggleBtn) {
        const rect = toggleBtn.getBoundingClientRect();
        if (rect.width > 0) {
          x = rect.left + rect.width / 2;
          y = rect.top + rect.height / 2;
        }
      }

      const maxX = Math.max(x, window.innerWidth - x);
      const maxY = Math.max(y, window.innerHeight - y);
      const radius = Math.hypot(maxX, maxY) + 24;

      root.style.setProperty('--vt-x', `${Math.round(x)}px`);
      root.style.setProperty('--vt-y', `${Math.round(y)}px`);
      root.style.setProperty('--vt-r', `${Math.ceil(radius)}px`);
    };

    const toggleXray = (originEvent) => {
      const next = !this.xrayActive;
      setTransitionOrigin(originEvent);

      if (typeof document.startViewTransition === 'function' && !this.prefersReduced) {
        root.classList.add('vt-xray');
        try {
          const vt = document.startViewTransition(() => {
            applyXray(next);
          });
          vt.finished.finally(() => {
            root.classList.remove('vt-xray');
          });
        } catch (_) {
          root.classList.remove('vt-xray');
          applyXray(next);
        }
      } else {
        applyXray(next);
      }
    };

    this.toggleXray = toggleXray;

    if (toggleBtn) {
      toggleBtn.addEventListener('click', (event) => toggleXray(event));
    }
    if (exitBtn) {
      exitBtn.addEventListener('click', (event) => {
        if (this.xrayActive) toggleXray(event);
      });
    }

    window.addEventListener(
      'resize',
      () => {
        if (this.xrayActive) renderHudStats();
      },
      { passive: true }
    );

    // Restore X-Ray state cleanly across multi-page navigation if user enabled it
    try {
      if (sessionStorage.getItem('portfolio_xray') === 'on') {
        applyXray(true, true);
      }
    } catch (_) {
      // Ignore storage restrictions
    }
  }

  /* --- Native `<dialog>` Command Palette (Modern Web Guidance Top-Layer + Safari Fallbacks) --- */
  initCommandPalette() {
    const dialog = document.getElementById('cmdDialog');
    const openBtn = document.getElementById('cmdOpenBtn');
    const closeBtn = document.getElementById('cmdCloseBtn');
    const input = document.getElementById('cmdInput');
    const list = document.getElementById('cmdList');
    const soundStatus = document.getElementById('cmdSoundStatus');
    if (!dialog || !input || !list) return;

    this.cmdDialog = dialog;
    const onIndex = Boolean(document.getElementById('experience'));
    let activeIdx = 0;
    let currentItems = [];

    const updateSoundLabel = () => {
      if (soundStatus) {
        soundStatus.textContent = `Tactile clicks: ${this.audio.enabled ? 'On' : 'Off'}`;
      }
    };

    const closeTopLayer = () => {
      if (!dialog.open) return;
      if (supportsTopLayerExit() || this.prefersReduced) {
        dialog.close();
        return;
      }
      dialog.dataset.closing = '';
      const anims = typeof dialog.getAnimations === 'function' ? dialog.getAnimations({ subtree: true }) : [];
      Promise.allSettled(anims.map((a) => a.finished)).then(() => {
        delete dialog.dataset.closing;
        if (dialog.open) dialog.close();
      });
    };

    const goTarget = (hashOrPath) => {
      closeTopLayer();
      if (hashOrPath.startsWith('#') && onIndex) {
        const target = document.querySelector(hashOrPath);
        if (target) {
          target.scrollIntoView({ behavior: this.prefersReduced ? 'auto' : 'smooth' });
        }
      } else if (hashOrPath.startsWith('#')) {
        window.location.href = `index.html${hashOrPath}`;
      } else {
        window.location.href = hashOrPath;
      }
    };

    const getCommands = () => [
      {
        label: this.xrayActive ? 'Exit Schematic X-Ray mode' : 'Enter Schematic X-Ray mode',
        meta: 'Press X',
        keywords: 'xray blueprint inspect wireframe margin notes architecture',
        run: () => {
          closeTopLayer();
          if (this.toggleXray) this.toggleXray();
        }
      },
      {
        label: this.audio.enabled ? 'Mute tactile sound clicks' : 'Enable subtle tactile sound clicks',
        meta: 'Web Audio',
        keywords: 'sound audio mute clicks hardware ticks',
        run: () => {
          this.audio.setEnabled(!this.audio.enabled);
          updateSoundLabel();
          this.showToast(this.audio.enabled ? 'Tactile clicks enabled' : 'Tactile clicks muted');
          renderList(input.value);
        }
      },
      {
        label: 'Copy email address (jaijiteshsp@gmail.com)',
        meta: 'Clipboard',
        keywords: 'email mail contact copy reach out',
        run: () => {
          closeTopLayer();
          this.copyEmail('jaijiteshsp@gmail.com');
        }
      },
      {
        label: 'Jump to Vaarta internship',
        meta: 'Chapter I',
        keywords: 'vaarta internship frontend landing webapp dossier',
        run: () => goTarget('#experience')
      },
      {
        label: 'Jump to 3D Room in Your Browser',
        meta: 'Chapter II',
        keywords: '3d room threejs webgl draco workstation',
        run: () => goTarget('#proj-room3d')
      },
      {
        label: 'Jump to AutoBot & live PID tuner',
        meta: 'Chapter III',
        keywords: 'autobot robotics esp32 freertos pid tuner firmware 12 layers',
        run: () => goTarget('#proj-autobot')
      },
      {
        label: 'Jump to WindSim aerodynamics tunnel',
        meta: 'Chapter IV',
        keywords: 'windsim cfd airfoil lattice boltzmann d3q19 drag lift',
        run: () => goTarget('#proj-windsim')
      },
      {
        label: 'Jump to Atlas, Berry & Performance Monitor',
        meta: 'Chapter V',
        keywords: 'atlas android kotlin berry python ai performance monitor electron windows speaksafe',
        run: () => goTarget('#systems')
      },
      {
        label: 'Jump to ImpactX 3.0 Hackathon (FarmAssist AI)',
        meta: 'Chapter VI',
        keywords: 'impactx hackathon third place farmassist raspberry pi',
        run: () => goTarget('#recognition')
      },
      {
        label: 'Open Personal Archive & 3D Badge',
        meta: 'Page',
        keywords: 'personal archive books music radiohead interstellar steins gate badge',
        run: () => goTarget('personal.html')
      },
      {
        label: 'Open Contact & Summer 2027 Availability',
        meta: 'Page',
        keywords: 'contact availability internship summer 2027 vit vellore',
        run: () => goTarget('contact.html')
      },
      {
        label: 'Launch live 3D Room deployment',
        meta: 'GitHub Pages',
        keywords: 'live demo 3d room berrf35 github pages',
        run: () => {
          closeTopLayer();
          window.open('https://berrf35.github.io/3d-room-in-your-browser/', '_blank', 'noopener,noreferrer');
        }
      },
      {
        label: 'Launch live WindSim deployment',
        meta: 'GitHub Pages',
        keywords: 'live demo windsim cfd github pages',
        run: () => {
          closeTopLayer();
          window.open('https://berrf35.github.io/Windsim/', '_blank', 'noopener,noreferrer');
        }
      },
      {
        label: 'Launch live SpeakSafe deployment',
        meta: 'GitHub Pages',
        keywords: 'live demo speaksafe speech audio github pages',
        run: () => {
          closeTopLayer();
          window.open('https://berrf35.github.io/speaksafe/', '_blank', 'noopener,noreferrer');
        }
      },
      {
        label: 'Open GitHub profile (@BerrF35)',
        meta: 'External',
        keywords: 'github code repositories berrf35',
        run: () => {
          closeTopLayer();
          window.open('https://github.com/BerrF35', '_blank', 'noopener,noreferrer');
        }
      }
    ];

    const syncHighlight = () => {
      const btns = list.querySelectorAll('.cmd-item-btn');
      btns.forEach((btn, idx) => {
        const focused = idx === activeIdx;
        btn.classList.toggle('is-focused', focused);
        btn.setAttribute('aria-selected', String(focused));
        if (focused) {
          btn.scrollIntoView({ block: 'nearest' });
        }
      });
    };

    const renderList = (query = '') => {
      const q = query.trim().toLowerCase();
      const all = getCommands();
      currentItems = q
        ? all.filter((item) => `${item.label} ${item.meta} ${item.keywords}`.toLowerCase().includes(q))
        : all;

      activeIdx = 0;
      list.innerHTML = '';

      if (!currentItems.length) {
        const empty = document.createElement('li');
        empty.className = 'cmd-item-btn';
        empty.textContent = 'No matching commands. Try "xray", "pid", "windsim", or "archive".';
        list.appendChild(empty);
        return;
      }

      currentItems.forEach((item, idx) => {
        const li = document.createElement('li');
        li.setAttribute('role', 'option');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cmd-item-btn';
        if (idx === 0) btn.classList.add('is-focused');
        btn.setAttribute('aria-selected', String(idx === 0));

        const title = document.createElement('span');
        title.textContent = item.label;
        const meta = document.createElement('span');
        meta.className = 'cmd-item-meta';
        meta.textContent = item.meta;

        btn.appendChild(title);
        btn.appendChild(meta);
        btn.addEventListener('mouseenter', () => {
          activeIdx = idx;
          syncHighlight();
        });
        btn.addEventListener('click', () => {
          this.audio.playTick(840);
          item.run();
        });

        li.appendChild(btn);
        list.appendChild(li);
      });
    };

    const openPalette = () => {
      if (dialog.open) return;
      updateSoundLabel();
      input.value = '';
      renderList('');
      dialog.showModal();
      input.focus();
      this.audio.playTick(780);
    };

    this.openCommandPalette = openPalette;

    if (openBtn) openBtn.addEventListener('click', openPalette);
    if (closeBtn) closeBtn.addEventListener('click', closeTopLayer);

    input.addEventListener('input', () => renderList(input.value));
    input.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        if (currentItems.length) {
          activeIdx = (activeIdx + 1) % currentItems.length;
          syncHighlight();
        }
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        if (currentItems.length) {
          activeIdx = (activeIdx - 1 + currentItems.length) % currentItems.length;
          syncHighlight();
        }
      } else if (event.key === 'Enter') {
        event.preventDefault();
        if (currentItems[activeIdx]) {
          this.audio.playTick(840);
          currentItems[activeIdx].run();
        }
      }
    });

    // Safari fallback for `closedby="any"` light dismiss
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      dialog.addEventListener('click', (event) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const outside =
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom;
        if (outside) closeTopLayer();
      });
    }

    // Intercept Escape cancel when browser lacks native top-layer exit animation
    dialog.addEventListener('cancel', (event) => {
      if (!supportsTopLayerExit() && !this.prefersReduced) {
        event.preventDefault();
        closeTopLayer();
      }
    });
  }

  /* --- Global Keyboard Shortcuts (Ctrl+K / Cmd+K, X for X-Ray) --- */
  initGlobalShortcuts() {
    window.addEventListener('keydown', (event) => {
      const mod = event.ctrlKey || event.metaKey;

      if (mod && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (this.cmdDialog && this.cmdDialog.open) {
          this.cmdDialog.close();
        } else if (this.openCommandPalette) {
          this.openCommandPalette();
        }
        return;
      }

      if (this.cmdDialog && this.cmdDialog.open) return;
      if (isEditableTarget(event.target) || event.ctrlKey || event.metaKey || event.altKey) return;

      if (event.key.toLowerCase() === 'x') {
        event.preventDefault();
        if (this.toggleXray) this.toggleXray();
      }
    });
  }

  /* --- Choreographed Section Entrances & Optical Shutter Reveals --- */
  initChoreographedReveals() {
    const targets = Array.from(document.querySelectorAll('[data-reveal], [data-shutter]'));
    if (!targets.length) return;

    if (this.prefersReduced || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-in'));
      return;
    }

    const revealIfPast = () => {
      const vh = window.innerHeight || 900;
      targets.forEach((el) => {
        if (el.classList.contains('is-in')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.96) {
          el.classList.add('is-in');
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px -2% 0px' }
    );

    targets.forEach((el) => observer.observe(el));
    revealIfPast();
    window.addEventListener('scroll', revealIfPast, { passive: true });
    window.addEventListener('hashchange', () => setTimeout(revealIfPast, 120));
  }

  /* --- Rolling Odometer Figures (88.8%, 37 checks) --- */
  initRollingFigures() {
    const items = Array.from(document.querySelectorAll('[data-roll]'));
    if (!items.length || this.prefersReduced) return;

    const animateFigure = (el) => {
      if (el.dataset.rolled === '1') return;
      el.dataset.rolled = '1';

      const finalText = el.dataset.roll || el.textContent.trim();
      const match = finalText.match(/^([^\d-]*)([\d.]+)(.*)$/);
      if (!match) return;

      const [, prefix, numStr, suffix] = match;
      const targetVal = parseFloat(numStr);
      const decimals = (numStr.split('.')[1] || '').length;
      const duration = 440;
      const start = performance.now();

      const step = (now) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(2, -10 * p);
        const current = targetVal * eased;
        el.textContent = `${prefix}${current.toFixed(decimals)}${suffix}`;
        if (p < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = finalText;
        }
      };

      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateFigure(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* --- Witty Inline Handle Flip (Berry <-> @BerrF35) --- */
  initHandleFlip() {
    const btn = document.getElementById('handleFlipBtn');
    if (!btn) return;

    let flipped = false;
    btn.addEventListener('click', () => {
      flipped = !flipped;
      btn.textContent = flipped ? '@BerrF35' : 'Berry';
      this.audio.playTick(flipped ? 960 : 720);
      if (flipped) {
        this.showToast('Same person across GitHub (@BerrF35) and everywhere else.');
      }
    });
  }

  /* --- Steins;Gate Divergence Worldline Easter Egg (`personal.html`) --- */
  initWorldlineEasterEgg() {
    const btn = document.getElementById('worldlineBtn');
    if (!btn) return;

    let locked = false;
    btn.addEventListener('click', () => {
      locked = !locked;
      this.audio.playDetent(locked ? 820 : 580);

      if (!locked) {
        btn.textContent = 'Worldline';
        return;
      }

      if (this.prefersReduced) {
        btn.textContent = '1.048596';
        this.showToast('Steins Gate divergence locked: 1.048596');
        return;
      }

      let ticks = 0;
      const scramble = setInterval(() => {
        ticks += 1;
        if (ticks >= 10) {
          clearInterval(scramble);
          btn.textContent = '1.048596';
          this.showToast('Steins Gate divergence locked: 1.048596');
          return;
        }
        const n = (0.3 + Math.random() * 0.9).toFixed(6);
        btn.textContent = n;
      }, 36);
    });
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

  copyEmail(email) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(email)
        .then(() => this.showToast(`Copied ${email}`))
        .catch(() => this.showToast(`Email: ${email}`));
    } else {
      this.showToast(`Email: ${email}`);
    }
  }

  /* --- Email Copy --- */
  initEmailCopy() {
    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-action="copy-email"]');
      if (!trigger) return;

      event.preventDefault();
      this.audio.playTick(820);
      const email = trigger.dataset.email || 'jaijiteshsp@gmail.com';
      this.copyEmail(email);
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

      this.audio.playDetent(740);
      this.showToast('Draft copied to clipboard. Opening mail client...');
      setTimeout(() => {
        window.location.href = mailto;
      }, 320);
    });
  }

  /* --- Prologue Pointer-Reactive 4-Stratum Stack Cutaway --- */
  initHeroStack() {
    const container = document.getElementById('heroStack');
    const shell = document.getElementById('heroStackShell');
    const canvas = document.getElementById('heroStackCanvas');
    const readout = document.getElementById('stackReadoutText');
    const jumpLink = document.getElementById('stackJumpLink');
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const buttons = Array.from(container.querySelectorAll('.stratum-btn'));
    let activeKey = 'surface';
    let isVisible = true;
    let t = 0;

    // Smooth pointer state normalized to [-1, 1]
    const ptr = { tx: 0, ty: 0, x: 0, y: 0, active: false };

    if (shell) {
      shell.addEventListener('pointermove', (event) => {
        const rect = shell.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        ptr.tx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        ptr.ty = ((event.clientY - rect.top) / rect.height) * 2 - 1;
        ptr.active = true;
        if (this.prefersReduced) {
          ptr.x = ptr.tx;
          ptr.y = ptr.ty;
          renderSchematic(0);
        }
      });

      shell.addEventListener('pointerleave', () => {
        ptr.tx = 0;
        ptr.ty = 0;
        ptr.active = false;
      });
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    obs.observe(canvas);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(260, Math.floor(canvas.parentElement.clientWidth));
      const height = 192;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      canvas.dataset.cssWidth = String(width);
      canvas.dataset.cssHeight = String(height);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const selectStratum = (key, withSound = false) => {
      const info = HERO_STRATA[key];
      if (!info) return;
      const changed = activeKey !== key;
      activeKey = key;
      buttons.forEach((btn) => {
        btn.setAttribute('aria-selected', String(btn.dataset.stratum === key));
      });
      if (readout) readout.textContent = info.text;
      if (jumpLink) {
        jumpLink.setAttribute('href', info.href);
        jumpLink.textContent = info.cta;
      }
      if (changed && withSound) {
        this.audio.playTick(760);
      }
      renderSchematic(0);
    };

    buttons.forEach((btn, pos) => {
      btn.addEventListener('click', () => selectStratum(btn.dataset.stratum, true));
      btn.addEventListener('mouseenter', () => selectStratum(btn.dataset.stratum, false));
      btn.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
          event.preventDefault();
          const next = buttons[(pos + 1) % buttons.length];
          selectStratum(next.dataset.stratum, true);
          next.focus();
        } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
          event.preventDefault();
          const prev = buttons[(pos - 1 + buttons.length) % buttons.length];
          selectStratum(prev.dataset.stratum, true);
          prev.focus();
        }
      });
    });

    const renderSchematic = (dt) => {
      const w = parseFloat(canvas.dataset.cssWidth) || 500;
      const h = parseFloat(canvas.dataset.cssHeight) || 192;
      t += dt;

      // Smooth spring-like interpolation toward pointer coordinates
      ptr.x += (ptr.tx - ptr.x) * 0.14;
      ptr.y += (ptr.ty - ptr.y) * 0.14;

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#283c46';
      ctx.fillRect(0, 0, w, h);

      // Architectural coordinate grid dots
      ctx.fillStyle = 'rgba(247, 249, 250, 0.14)';
      for (let gx = 24; gx < w; gx += 32) {
        for (let gy = 22; gy < h; gy += 32) {
          ctx.fillRect(gx, gy, 1.5, 1.5);
        }
      }

      if (activeKey === 'surface') {
        // Pointer-parallax UI surface + isometric 3D viewport wireframe
        const idle = this.prefersReduced ? 0 : Math.sin(t * 1.3) * 4;
        const shiftX = ptr.x * 16 + idle;
        const shiftY = ptr.y * 9;
        const cx = w * 0.5;
        const cy = h * 0.52;

        // Back landing layout plane (moves opposite for subtle depth)
        ctx.strokeStyle = 'rgba(247, 249, 250, 0.28)';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(cx - 154 - shiftX * 0.35, cy - 52 - shiftY * 0.35, 134, 98);
        ctx.fillStyle = 'rgba(247, 249, 250, 0.08)';
        ctx.fillRect(cx - 142 - shiftX * 0.35, cy - 38 - shiftY * 0.35, 64, 10);
        ctx.fillRect(cx - 142 - shiftX * 0.35, cy - 20 - shiftY * 0.35, 106, 48);

        // Foreground elevated JAIJITESH.OS window
        const wx = cx - 22 + shiftX;
        const wy = cy - 58 + shiftY;
        ctx.fillStyle = '#1f3038';
        ctx.fillRect(wx, wy, 172, 112);
        ctx.strokeStyle = '#58c2cf';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(wx, wy, 172, 112);

        // Isometric cube responding subtly to pointer yaw/pitch
        const ix = wx + 86;
        const iy = wy + 58;
        const s = 26;
        const yaw = ptr.x * 5;
        const pitch = ptr.y * 4;
        ctx.strokeStyle = '#f7f9fa';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(ix + yaw * 0.4, iy - s + pitch * 0.4);
        ctx.lineTo(ix + s * 0.9, iy - s * 0.45 + pitch * 0.2);
        ctx.lineTo(ix + s * 0.9, iy + s * 0.55);
        ctx.lineTo(ix - yaw * 0.2, iy + s);
        ctx.lineTo(ix - s * 0.9, iy + s * 0.55);
        ctx.lineTo(ix - s * 0.9, iy - s * 0.45 - pitch * 0.2);
        ctx.closePath();
        ctx.moveTo(ix, iy + pitch * 0.3);
        ctx.lineTo(ix - yaw * 0.2, iy + s);
        ctx.moveTo(ix, iy + pitch * 0.3);
        ctx.lineTo(ix + s * 0.9, iy - s * 0.45 + pitch * 0.2);
        ctx.moveTo(ix, iy + pitch * 0.3);
        ctx.lineTo(ix - s * 0.9, iy - s * 0.45 - pitch * 0.2);
        ctx.stroke();
      } else if (activeKey === 'silicon') {
        // Tracked chassis + pointer-responsive PID target setpoint
        const cx = w * 0.28;
        const cy = h * 0.52;
        const driveRate = 24 + ptr.x * 46;
        const treadShift = this.prefersReduced ? 0 : (((t * driveRate) % 12) + 12) % 12;

        ctx.fillStyle = '#1f3038';
        ctx.strokeStyle = '#f7f9fa';
        ctx.lineWidth = 1.4;
        ctx.fillRect(cx - 46, cy - 34, 92, 68);
        ctx.strokeRect(cx - 46, cy - 34, 92, 68);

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

        // Pointer shifts setpoint vertically and adjusts damping subtly
        const gx = w * 0.52;
        const gw = w * 0.41;
        const setY = h * 0.42 + ptr.y * 26;
        const damping = Math.max(2.0, 4.2 - ptr.x * 1.4);

        ctx.strokeStyle = 'rgba(247, 249, 250, 0.3)';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(gx, setY);
        ctx.lineTo(gx + gw, setY);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = '#58c2cf';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        for (let i = 0; i <= 72; i++) {
          const u = i / 72;
          const x = gx + u * gw;
          const phaseOffset = this.prefersReduced ? 0 : Math.sin(t * 1.3) * 0.1;
          const y = setY + Math.exp(-u * damping) * Math.cos(u * 13.5 - phaseOffset) * 44;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      } else if (activeKey === 'physics') {
        // Pointer-pitched laminar foil right in the hero
        const cx = w * 0.48;
        const cy = h * 0.54;
        const pitchRad = 0.11 + ptr.y * 0.17;
        const circ = (pitchRad + 0.05) * 90;

        for (let i = 0; i < 9; i++) {
          const norm = (i / 8) * 2 - 1;
          const baseY = cy + norm * 66;
          ctx.beginPath();
          for (let s = 0; s <= 64; s++) {
            const x = (s / 64) * w;
            const dx = x - cx;
            const dy = baseY - cy;
            const push = (1400 * dy) / (dx * dx + dy * dy + 1600);
            const liftBend = -circ * Math.exp(-(dx * dx) / 7600) * (1 / (1 + Math.abs(dy) / 34));
            const wake = dx > 0 ? circ * 0.35 * (1 - Math.exp(-dx / 95)) * Math.exp(-(dy * dy) / 5600) : 0;
            const y = baseY + push * 1.35 + liftBend + wake;
            if (s === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = Math.abs(norm) < 0.4 ? '#58c2cf' : 'rgba(247, 249, 250, 0.28)';
          ctx.lineWidth = Math.abs(norm) < 0.4 ? 1.5 : 1;
          ctx.stroke();
        }

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(pitchRad);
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
        // Personal OS: pointer scrubs route marker along Vellore trajectory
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

        const totalSegs = pts.length - 1;
        const progress = ptr.active
          ? Math.min(0.999, Math.max(0, (ptr.x + 1) * 0.5)) * totalSegs
          : this.prefersReduced
            ? 1.5
            : (t * 0.55) % totalSegs;

        const i = Math.floor(progress);
        const f = progress - i;
        const px = pts[i].x + (pts[i + 1].x - pts[i].x) * f;
        const py = pts[i].y + (pts[i + 1].y - pts[i].y) * f;

        ctx.strokeStyle = '#f7f9fa';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(px, py, 8.5, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Quiet coordinate reticle readout when hovering
      if (ptr.active) {
        const cx = ((ptr.x + 1) * 0.5 * w);
        const cy = ((ptr.y + 1) * 0.5 * h);
        ctx.strokeStyle = 'rgba(88, 194, 207, 0.25)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx - 7, cy);
        ctx.lineTo(cx + 7, cy);
        ctx.moveTo(cx, cy - 7);
        ctx.lineTo(cx, cy + 7);
        ctx.stroke();
      }
    };

    let last = performance.now();
    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (isVisible && !this.prefersReduced) {
        renderSchematic(dt);
      }
      requestAnimationFrame(loop);
    };

    renderSchematic(0);
    if (!this.prefersReduced) requestAnimationFrame(loop);
  }

  /* --- Vaarta Smooth CSS Grid Depth Disclosure --- */
  initVaartaDepthToggle() {
    const group = document.getElementById('vaartaDepthToggle');
    if (!group) return;

    const buttons = Array.from(group.querySelectorAll('.depth-btn'));
    const panels = Array.from(document.querySelectorAll('[data-depth-collapse]'));

    const setDepth = (mode) => {
      const detailed = mode === 'detailed';
      buttons.forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.dataset.depth === mode));
      });
      panels.forEach((panel) => {
        panel.classList.toggle('is-open', detailed);
        panel.setAttribute('aria-hidden', String(!detailed));
      });
      this.audio.playDetent(detailed ? 740 : 540);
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

    const selectLayer = (layerIdx, withSound = false) => {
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

      if (withSound) this.audio.playTick(620 + layerIdx * 24);
    };

    buttons.forEach((btn, pos) => {
      const idx = Number(btn.dataset.layer);
      btn.tabIndex = idx === 0 ? 0 : -1;
      btn.addEventListener('click', () => selectLayer(idx, true));
      btn.addEventListener('keydown', (event) => {
        let nextPos = null;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
          nextPos = (pos + 1) % buttons.length;
        } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
          nextPos = (pos - 1 + buttons.length) % buttons.length;
        }
        if (nextPos !== null) {
          event.preventDefault();
          selectLayer(Number(buttons[nextPos].dataset.layer), true);
          buttons[nextPos].focus();
        }
      });
    });
  }

  /* --- AutoBot Interactive Closed-Loop PID Step-Response Visualizer --- */
  initPidTuner() {
    const canvas = document.getElementById('pidCanvas');
    const kpSlider = document.getElementById('kpSlider');
    const kdSlider = document.getElementById('kdSlider');
    const kpVal = document.getElementById('kpVal');
    const kdVal = document.getElementById('kdVal');
    const statusEl = document.getElementById('pidStatusText');
    const quipEl = document.getElementById('pidQuip');
    if (!canvas || !kpSlider || !kdSlider) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(220, Math.floor(canvas.parentElement.clientWidth));
      const height = 108;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      canvas.dataset.cssWidth = String(width);
      canvas.dataset.cssHeight = String(height);
    };

    const simulateAndRender = () => {
      const kp = parseFloat(kpSlider.value);
      const kd = parseFloat(kdSlider.value);
      if (kpVal) kpVal.textContent = kp.toFixed(1);
      if (kdVal) kdVal.textContent = kd.toFixed(1);

      const w = parseFloat(canvas.dataset.cssWidth) || 380;
      const h = parseFloat(canvas.dataset.cssHeight) || 108;

      // Discrete second-order tracked-drive velocity plant under PID control
      const steps = 140;
      const dt = 0.05;
      const ki = 0.18;
      const friction = 0.42;
      let y = 0;
      let v = 0;
      let integral = 0;
      let prevErr = 0;
      let peak = 0;
      const samples = [];

      for (let i = 0; i < steps; i++) {
        const target = i < 10 ? 0 : 1;
        const err = target - y;
        integral = Math.max(-2.2, Math.min(2.2, integral + err * dt));
        const deriv = i === 0 ? 0 : (err - prevErr) / dt;
        prevErr = err;

        const u = kp * err + ki * integral + kd * deriv;
        const accel = u - friction * v;
        v += accel * dt;
        y += v * dt;
        y = Math.max(-0.4, Math.min(1.9, y));
        if (i >= 10 && y > peak) peak = y;
        samples.push(y);
      }

      const overshootPct = Math.max(0, (peak - 1) * 100);
      const tailSlice = samples.slice(-24);
      const tailSwing = Math.max(...tailSlice) - Math.min(...tailSlice);
      const finalVal = samples[samples.length - 1];

      let statusText = 'Critically damped';
      let quipText = 'Sweet spot: fast climb, quiet settle, happy FreeRTOS motor task.';

      if (tailSwing > 0.16 || overshootPct > 36) {
        statusText = `Oscillating (${Math.round(overshootPct)}% peak)`;
        quipText = 'Hostel-chair hazard: high Kp with thin Kd makes the tracks ring relentlessly. Safety supervision cuts PWM here.';
      } else if (overshootPct > 12) {
        statusText = `Underdamped (+${Math.round(overshootPct)}%)`;
        quipText = 'Snappy turn-in with visible overshoot before settling back onto the heading setpoint.';
      } else if (finalVal < 0.9 || (kp < 1.3 && kd > 1.5)) {
        statusText = 'Overdamped';
        quipText = 'Cautious climb: zero overshoot, though tight waypoint corners start to lag.';
      }

      if (statusEl) statusEl.textContent = statusText;
      if (quipEl) quipEl.textContent = quipText;

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#283c46';
      ctx.fillRect(0, 0, w, h);

      const mapY = (val) => h - 14 - (val / 1.65) * (h - 26);
      const setY = mapY(1.0);
      const zeroY = mapY(0.0);

      // Baseline & target setpoint
      ctx.strokeStyle = 'rgba(247, 249, 250, 0.12)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, zeroY);
      ctx.lineTo(w, zeroY);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(247, 249, 250, 0.34)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo((10 / (steps - 1)) * w, setY);
      ctx.lineTo(w, setY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Step response curve
      ctx.beginPath();
      samples.forEach((val, idx) => {
        const px = (idx / (steps - 1)) * w;
        const py = mapY(val);
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.strokeStyle = overshootPct > 36 ? '#f7f9fa' : '#58c2cf';
      ctx.lineWidth = 2;
      ctx.stroke();
    };

    kpSlider.addEventListener('input', simulateAndRender);
    kdSlider.addEventListener('input', simulateAndRender);

    resize();
    simulateAndRender();
    window.addEventListener(
      'resize',
      () => {
        resize();
        simulateAndRender();
      },
      { passive: true }
    );
  }

  /* --- WindSim Drag-to-Pitch Dual-Airfoil Interactive Flow Instrument --- */
  initWindSimInstrument() {
    const canvas = document.getElementById('windsimLabCanvas');
    const wrap = document.getElementById('windsimCanvasWrap');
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

    let isPlaying = !this.prefersReduced;
    let isVisible = true;
    let profile = '2412';
    let phase = 0;

    if (toggleBtn) {
      toggleBtn.textContent = isPlaying ? 'Pause flow' : 'Play flow';
      toggleBtn.addEventListener('click', () => {
        isPlaying = !isPlaying;
        toggleBtn.textContent = isPlaying ? 'Pause flow' : 'Play flow';
        this.audio.playTick(isPlaying ? 740 : 520);
        if (isPlaying) drawFrame();
      });
    }

    profileBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        profile = btn.dataset.profile || '2412';
        profileBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        this.audio.playDetent(profile === '2412' ? 680 : 580);
        updateMetrics();
        renderFlow(0);
      });
    });

    // Direct vertical pointer drag on the tunnel canvas pitches the airfoil smoothly
    if (wrap) {
      let dragging = false;
      let startY = 0;
      let startAoa = 6;

      wrap.addEventListener('pointerdown', (event) => {
        dragging = true;
        startY = event.clientY;
        startAoa = parseFloat(aoaSlider.value);
        if (wrap.setPointerCapture) wrap.setPointerCapture(event.pointerId);
      });

      wrap.addEventListener('pointermove', (event) => {
        if (!dragging) return;
        const dy = event.clientY - startY;
        // Dragging nose up (negative dy) or trailing edge down pitches AoA smoothly
        const raw = startAoa - dy * 0.085;
        const clamped = Math.max(-4, Math.min(16, Math.round(raw * 2) / 2));
        if (parseFloat(aoaSlider.value) !== clamped) {
          aoaSlider.value = String(clamped);
          updateMetrics();
          renderFlow(0);
        }
      });

      const endDrag = () => {
        dragging = false;
      };
      wrap.addEventListener('pointerup', endDrag);
      wrap.addEventListener('pointercancel', endDrag);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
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
    window.addEventListener(
      'resize',
      () => {
        resize();
        renderFlow(0);
      },
      { passive: true }
    );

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
        const yt =
          5 *
          t *
          (0.2969 * Math.sqrt(x) -
            0.126 * x -
            0.3516 * x * x +
            0.2843 * x * x * x -
            0.1015 * x * x * x * x);
        let yc = 0;
        let dyc = 0;
        if (m > 0) {
          if (x < p) {
            yc = (m / (p * p)) * (2 * p * x - x * x);
            dyc = ((2 * m) / (p * p)) * (p - x);
          } else {
            yc = (m / ((1 - p) * (1 - p))) * (1 - 2 * p + 2 * p * x - x * x);
            dyc = ((2 * m) / ((1 - p) * (1 - p))) * (p - x);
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

      // Reference tunnel centerline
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
          const r2 = dx * dx + dy0 * dy0 + chord * 0.24 * (chord * 0.24);
          const bodyPush = (chord * 0.26 * (chord * 0.26) * dy0) / r2;
          const upwash =
            -circulation * Math.exp(-(dx * dx) / (chord * chord * 1.1)) * (1 / (1 + Math.abs(dy0) / 48));
          const downwash =
            dx > 0
              ? circulation * 0.42 * (1 - Math.exp(-dx / (chord * 0.85))) * Math.exp(-(dy0 * dy0) / (110 * 110))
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

        ctx.strokeStyle = isNearCore ? 'rgba(88, 194, 207, 0.74)' : 'rgba(247, 249, 250, 0.24)';
        ctx.lineWidth = isNearCore ? 1.5 : 1.05;
        ctx.stroke();

        // Advected tracer particles along flow lines
        for (let pIdx = 0; pIdx < 3; pIdx++) {
          const px = (phase * 38 + (pIdx * w) / 3 + i * 57) % w;
          const dx = px - cx;
          const dy0 = baseY - cy;
          const r2 = dx * dx + dy0 * dy0 + chord * 0.24 * (chord * 0.24);
          const bodyPush = (chord * 0.26 * (chord * 0.26) * dy0) / r2;
          const upwash =
            -circulation * Math.exp(-(dx * dx) / (chord * chord * 1.1)) * (1 / (1 + Math.abs(dy0) / 48));
          const downwash =
            dx > 0
              ? circulation * 0.42 * (1 - Math.exp(-dx / (chord * 0.85))) * Math.exp(-(dy0 * dy0) / (110 * 110))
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

      // Subtle upper suction / lower compression pressure-differential vectors
      const vecIndices = [6, 11, 16, 22, 28];
      vecIndices.forEach((idx, n) => {
        const pt = upper[idx];
        const falloff = 1 - n * 0.16;
        const len = Math.max(4, Math.abs(cl) * 20 * falloff * (1 - stallFactor * 0.45));
        ctx.strokeStyle = cl >= 0 ? 'rgba(88, 194, 207, 0.72)' : 'rgba(247, 249, 250, 0.45)';
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(pt.x, pt.y - 2);
        ctx.lineTo(pt.x, pt.y - 2 - (cl >= 0 ? len : -len * 0.5));
        ctx.stroke();
      });

      // Airfoil body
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

      // Chord reference axis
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

  /* --- Atlas Journey Reconstruction Strip + SVG Trajectory Leg Highlight --- */
  initAtlasStrip() {
    const strip = document.getElementById('atlasStrip');
    const detail = document.getElementById('atlasSegText');
    if (!strip || !detail) return;

    const buttons = Array.from(strip.querySelectorAll('.segment-btn'));
    const legs = Array.from(strip.querySelectorAll('.atlas-route-leg'));

    const activate = (btn, withSound = false) => {
      const key = btn.dataset.seg;
      if (!ATLAS_SEGMENTS[key]) return;

      buttons.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
      legs.forEach((leg) => {
        const isMatch = leg.dataset.leg === key;
        leg.classList.toggle('is-active', isMatch);
      });

      detail.textContent = ATLAS_SEGMENTS[key];
      if (withSound) this.audio.playTick(700);
    };

    buttons.forEach((btn, pos) => {
      btn.addEventListener('click', () => activate(btn, true));
      btn.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          const next = buttons[(pos + 1) % buttons.length];
          activate(next, true);
          next.focus();
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault();
          const prev = buttons[(pos - 1 + buttons.length) % buttons.length];
          activate(prev, true);
          prev.focus();
        }
      });
    });
  }

  /* --- Berry Local-First Runtime Pipeline Inspector + Sequential Step Pulse --- */
  initBerryPipeline() {
    const controls = document.getElementById('berryControls');
    const pipeline = document.getElementById('berryPipeline');
    const s1 = document.getElementById('berryStep1');
    const s2 = document.getElementById('berryStep2');
    const s3 = document.getElementById('berryStep3');
    if (!controls || !s1 || !s2 || !s3) return;

    const tabs = Array.from(controls.querySelectorAll('.wb-tab'));
    const rows = pipeline ? Array.from(pipeline.querySelectorAll('.pipeline-step')) : [];
    const timers = [];

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const steps = BERRY_FLOWS[tab.dataset.berry];
        if (!steps) return;

        tabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
        s1.textContent = steps[0];
        s2.textContent = steps[1];
        s3.textContent = steps[2];
        this.audio.playTick(760);

        timers.forEach((id) => clearTimeout(id));
        timers.length = 0;

        if (!this.prefersReduced && rows.length) {
          rows.forEach((row, idx) => {
            row.classList.add('is-pulsing');
            const id = setTimeout(() => {
              row.classList.remove('is-pulsing');
            }, 90 + idx * 85);
            timers.push(id);
          });
        }
      });
    });
  }

  /* --- Performance Monitor Animated Telemetry Mode Inspector --- */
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
    let isVisible = true;
    let phase = 0;
    const buttons = Array.from(controls.querySelectorAll('.wb-tab'));

    const nativeBase = [28, 31, 35, 33, 39, 44, 41, 37, 35, 38, 36, 33, 34, 36, 34, 37, 35];
    const fallbackBase = [40, 40, 42, 42, 41, 41, 43, 43, 42, 42, 41, 41, 42, 42, 42, 41, 41];

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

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

    const drawChart = (dt = 0) => {
      const w = parseFloat(canvas.dataset.cssWidth) || 440;
      const h = parseFloat(canvas.dataset.cssHeight) || 120;
      phase += dt;

      const base = mode === 'native' ? nativeBase : fallbackBase;

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#1f3038';
      ctx.fillRect(0, 0, w, h);

      // Reference horizontal grid lines
      ctx.strokeStyle = 'rgba(247, 249, 250, 0.1)';
      ctx.lineWidth = 1;
      [0.25, 0.5, 0.75].forEach((f) => {
        ctx.beginPath();
        ctx.moveTo(0, h * f);
        ctx.lineTo(w, h * f);
        ctx.stroke();
      });

      // Waveform path
      ctx.beginPath();
      const stepX = w / (base.length - 1);
      base.forEach((val, idx) => {
        const x = idx * stepX;
        const drift =
          this.prefersReduced
            ? 0
            : mode === 'native'
              ? Math.sin(phase * 2.2 + idx * 0.9) * 3.2 + Math.cos(phase * 3.7 + idx * 1.4) * 1.5
              : Math.round(Math.sin(phase * 0.7 + idx * 0.4)) * 1.2;
        const y = h - ((val + drift) / 100) * (h - 24) - 12;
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
        if (noteEl) {
          noteEl.textContent =
            'Illustrative preview: reads Windows WMI and CIM counters directly where exposed by host hardware.';
        }
      } else {
        if (cpuEl) cpuEl.textContent = '~42%';
        if (memEl) memEl.textContent = '11.4 GB';
        if (tempEl) tempEl.textContent = 'Estimated';
        if (noteEl) {
          noteEl.textContent =
            'Honest fallback state: clearly marks restricted or unavailable hardware sensors instead of fabricating precision.';
        }
      }
      this.audio.playDetent(nextMode === 'native' ? 700 : 520);
      drawChart(0);
    };

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => setMode(btn.dataset.mode));
    });

    resize();
    drawChart(0);

    if (!this.prefersReduced) {
      let last = performance.now();
      const loop = (now) => {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        if (isVisible) drawChart(dt);
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }

    window.addEventListener(
      'resize',
      () => {
        resize();
        drawChart(0);
      },
      { passive: true }
    );
  }
}

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    window.portfolioEngine = new PortfolioEngine();
  });
}
