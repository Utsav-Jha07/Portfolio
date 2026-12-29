/* ==========================================================================
   UTSAV JHA — "THE UNIVERSE OF UTSAV"
   Interactive 3D Canvas Engine · GSAP ScrollTrigger · Lenis · UI Logic
   Pure Vanilla JS — Zero Frameworks
   ========================================================================== */

/**
 * CENTRAL CONFIGURATION
 * Update your personal links, contact details, certificates, and
 * Higgsfield Seedance 2.0 video paths right here — zero HTML edits needed.
 */
const SITE_CONFIG = {
  email: "utsavjha0107@gmail.com",
  linkedin: "https://www.linkedin.com/in/utsav-jha-abab74370/",
  instagram: "https://www.instagram.com/utsav_bharadvaja/",
  github: "https://github.com/Utsav-Jha07",
  resumePdf: "./assets/Utsav-Jha-Resume.pdf",
  formEndpoint: "",                                // Optional Formspree / Web3Forms URL for real server-side delivery
  // Salted PBKDF2-HMAC-SHA256 verifier (ZERO plaintext passcode stored in source!).
  // Generate a new hash anytime in terminal:
  //   node -e "const c=require('crypto'),s=c.randomBytes(16);console.log({saltHex:s.toString('hex'),iterations:120000,hashHex:c.pbkdf2Sync('YOUR_NEW_CODE',s,120000,32,'sha256').toString('hex')})"
  inboxAuth: {
    saltHex: "284193207682d2889988853994eea32f",
    iterations: 120000,
    hashHex: "9938f2a23fb9e28da0a9e78ffbb397194055e860031781652df5c4f217baa6a4"
  },
  videosEnabled: false,                            // Flip to true once Seedance .mp4 clips are in ./assets/videos/
  videos: {
    origin: "./assets/videos/scene-01-origin.mp4",
    builder: "./assets/videos/scene-02-builder.mp4",
    horizon: "./assets/videos/scene-03-horizon.mp4"
  },
  certificates: {
    gpa: "./assets/images/cert-gpa-placeholder.webp",
    ysa: "./assets/images/cert-ysa-placeholder.webp",
    iccr: "./assets/images/cert-iccr-placeholder.webp"
  }
};

/* ==========================================================================
   Verified Data Maps (Strictly Factual — Zero Fabrication)
   ========================================================================== */

const SKILLS_DATA = {
  python: {
    label: "Python",
    cat: "Programming",
    note: "My go-to language for exploring data analysis, scripting, and machine learning libraries — used in Neural AI Coffee Analysis.",
    links: ["ml", "numpy", "pandas", "sklearn"]
  },
  cpp: {
    label: "C++",
    cat: "Programming",
    note: "Strengthening core computer science fundamentals, data structures, algorithms, and structured problem solving at DTU.",
    links: ["python", "git"]
  },
  ml: {
    label: "Machine Learning",
    cat: "AI & Data Science",
    note: "Actively exploring ML concepts, workflows, and real-world applications through self-study and DTU's Neural AI society.",
    links: ["python", "numpy", "pandas", "sklearn"]
  },
  numpy: {
    label: "NumPy",
    cat: "AI & Data Science",
    note: "Numerical arrays, reproducible random sampling, statistical summaries, and 3D plotting data grids in Python.",
    links: ["python", "pandas", "ml", "sklearn"]
  },
  pandas: {
    label: "Pandas",
    cat: "AI & Data Science",
    note: "Loading CSVs, cleaning missing values, datetime feature extraction, and exploring tabular datasets in Coffee_Shop.py.",
    links: ["python", "numpy", "ml", "sklearn"]
  },
  sklearn: {
    label: "Scikit-learn",
    cat: "AI & Data Science",
    note: "Exploring foundational classical machine learning pipelines, preprocessing, and model evaluation in Python.",
    links: ["python", "numpy", "pandas", "ml"]
  },
  html: {
    label: "HTML",
    cat: "Web & Tools",
    note: "Building clean, semantic, accessible web structures — including this static portfolio.",
    links: ["css", "js"]
  },
  css: {
    label: "CSS",
    cat: "Web & Tools",
    note: "Crafting responsive layouts, dark-mode design systems, glassmorphism, micro-interactions, and motion choreography.",
    links: ["html", "js"]
  },
  js: {
    label: "JavaScript",
    cat: "Web & Tools",
    note: "Powering interactive frontend experiences, Canvas 3D visuals, and server-side logic with Node.js.",
    links: ["html", "css", "node", "express", "git"]
  },
  node: {
    label: "Node.js",
    cat: "Web & Tools",
    note: "Server-side JavaScript runtime powering Bakeora's backend architecture, routing, and data layer.",
    links: ["js", "express", "git"]
  },
  express: {
    label: "Express.js",
    cat: "Web & Tools",
    note: "Used Express 5 inside Bakeora for MVC routes (/users, /owners, /products), EJS views, sessions, and middleware.",
    links: ["node", "js", "html"]
  },
  git: {
    label: "Git & GitHub",
    cat: "Web & Tools",
    note: "Version control, documenting learning milestones, and publishing code openly at github.com/Utsav-Jha07.",
    links: ["js", "python", "cpp", "node"]
  }
};

const PROJECTS_DATA = {
  bakeora: {
    eyebrow: "PROJECT 01 · VERIFIED GITHUB REPO",
    title: "Bakeora — Full-Stack Bakery Store",
    summary:
      "A full-stack bakery e-commerce web application built by Utsav Jha with an MVC architecture.",
    bullets: [
      "Verified stack from package.json: Node.js, Express.js (v5.2.1), EJS, CSS, JavaScript, and MongoDB via Mongoose (v9.1.3).",
      "Authentication & session dependencies: bcrypt, jsonwebtoken, express-session, cookie-parser, connect-flash, multer, and dotenv.",
      "Customer routes verified in app.js: /home, /login, /signup, /cart, and /account.",
      "Admin routes verified in app.js: /admin/login, /admin/dashboard, /admin/product, and /admin/add/product.",
      "Modular directory structure: config/, controllers/, middleware/, models/, routes/ (/owners, /users, /products), views/, and public/."
    ],
    repoUrl: "https://github.com/Utsav-Jha07/bakeora",
    repoLabel: "Open Bakeora on GitHub ↗"
  },
  coffee: {
    eyebrow: "PROJECT 02 · VERIFIED GITHUB REPO",
    title: "Neural AI — Coffee Analysis",
    summary:
      "Data analysis exploration marking Utsav's beginning into Python's scientific and data ecosystem.",
    bullets: [
      "Verified libraries from repository scripts: Python, NumPy, Pandas, Matplotlib (including 3D surface plots via mpl_toolkits.mplot3d), and Seaborn.",
      "Includes Coffee_Shop.py: reproducible sample generation, handling missing values, datetime feature extraction, sales calculation, order classification, and summary statistics (mean, median, std, 90th percentile).",
      "Includes 3d_graph.py, panda_practisse.py, num.py, and cleaned dataset coffee_analysis_cleaned.csv."
    ],
    repoUrl: "https://github.com/Utsav-Jha07/Neural_AI_Coffee_Analysis",
    repoLabel: "Open Coffee Analysis on GitHub ↗"
  },
  tts: {
    eyebrow: "PROJECT 03 · UPDATING SOON",
    title: "Text To Speech",
    summary:
      "A software project exploring text-to-speech functionality mentioned in Utsav's project brief.",
    bullets: [
      "Status: Not currently listed as a public repository under github.com/Utsav-Jha07.",
      "No unverified tech stack, live link, or performance claims are listed here.",
      "Once published publicly, update PROJECTS_DATA.tts and the card link with the real README details."
    ],
    repoUrl: "https://github.com/Utsav-Jha07",
    repoLabel: "Visit GitHub Profile ↗"
  }
};

/* ==========================================================================
   Helpers & Reduced Motion Check
   ========================================================================== */

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const isMobileViewport = () => window.innerWidth < 768;

const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (val, min, max) => Math.min(Math.max(val, min), max);

function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("is-show");
  toast.setAttribute("aria-hidden", "false");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove("is-show");
    toast.setAttribute("aria-hidden", "true");
  }, 3000);
}

/* ==========================================================================
   01. Apply SITE_CONFIG to DOM Links
   ========================================================================== */

function applySiteConfig() {
  const gh = document.getElementById("linkGithub");
  if (gh && SITE_CONFIG.github) gh.href = SITE_CONFIG.github;

  const emailDisplay = document.getElementById("emailDisplay");
  const btnCopyEmail = document.getElementById("btnCopyEmail");
  if (btnCopyEmail && emailDisplay) {
    if (SITE_CONFIG.email) {
      emailDisplay.textContent = SITE_CONFIG.email;
      btnCopyEmail.addEventListener("click", () => {
        navigator.clipboard?.writeText(SITE_CONFIG.email).then(() => {
          showToast("Email copied to clipboard — let's build!");
        }).catch(() => {
          window.location.href = `mailto:${SITE_CONFIG.email}`;
        });
      });
    } else {
      emailDisplay.textContent = "Email (Configure in SITE_CONFIG)";
      btnCopyEmail.classList.add("is-placeholder");
      btnCopyEmail.addEventListener("click", () => {
        showToast("Set SITE_CONFIG.email in script.js to enable one-click copy.");
      });
    }
  }

  const configureSocial = (id, url, label) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (url) {
      el.href = url;
      el.target = "_blank";
      el.rel = "noopener noreferrer";
      el.classList.remove("is-placeholder");
      el.textContent = `${label} ↗`;
    } else {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        showToast(`Add your ${label} URL inside SITE_CONFIG in script.js.`);
      });
    }
  };

  configureSocial("linkLinkedin", SITE_CONFIG.linkedin, "LinkedIn");
  configureSocial("linkInstagram", SITE_CONFIG.instagram, "Instagram");

  document.querySelectorAll(".js-resume-link").forEach((link) => {
    link.href = SITE_CONFIG.resumePdf;
    link.addEventListener("click", async (e) => {
      // Friendly check so visitors never hit a jarring 404 before PDF is uploaded
      if (location.protocol === "file:") return;
      try {
        const res = await fetch(SITE_CONFIG.resumePdf, { method: "HEAD" });
        if (!res.ok) {
          e.preventDefault();
          showToast("Resume PDF placeholder — add ./assets/Utsav-Jha-Resume.pdf when ready.");
        }
      } catch {
        // Let browser handle normally if offline/CORS
      }
    });
  });

  const yearEl = document.getElementById("footerYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* ==========================================================================
   02. Live IST Clock (New Delhi / DTU)
   ========================================================================== */

function initIstClock() {
  const clockEl = document.getElementById("istClock");
  if (!clockEl) return;
  const update = () => {
    try {
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
      }).format(new Date());
      clockEl.textContent = `IST ${formatted.toUpperCase()}`;
    } catch {
      clockEl.textContent = "IST · DELHI";
    }
  };
  update();
  setInterval(update, 30000);
}

/* ==========================================================================
   03. Fast Preloader + Hero Entrance Reveal
   ========================================================================== */

function initPreloader(onComplete) {
  const preloader = document.getElementById("preloader");
  const countEl = document.getElementById("preloaderCount");
  if (!preloader || prefersReducedMotion) {
    preloader?.classList.add("is-done");
    document.body.classList.remove("is-loading");
    onComplete?.();
    return;
  }

  let progress = 0;
  const tick = () => {
    progress = Math.min(100, progress + (progress < 70 ? 11 : 7));
    if (countEl) countEl.textContent = String(Math.floor(progress)).padStart(2, "0");
    if (progress < 100) {
      requestAnimationFrame(tick);
    } else {
      setTimeout(() => {
        preloader.classList.add("is-done");
        document.body.classList.remove("is-loading");
        onComplete?.();
      }, 120);
    }
  };
  requestAnimationFrame(tick);
}

/* ==========================================================================
   04. Ambient Starfield Canvas
   ========================================================================== */

function initAmbientStars() {
  const canvas = document.getElementById("ambient-stars");
  if (!canvas || prefersReducedMotion) return;
  const ctx = canvas.getContext("2d");
  let w = 0, h = 0, stars = [], scrollY = 0;

  const resize = () => {
    const dpr = 1; // Ambient starfield looks identical at 1x and cuts fill rate 3-4x
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = isMobileViewport() ? 36 : 68;
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.25 + 0.35,
      depth: Math.random() * 0.8 + 0.2,
      phase: Math.random() * Math.PI * 2,
      color: Math.random() > 0.65 ? "#8B5CF6" : Math.random() > 0.35 ? "#367BFF" : "#E8EDF7"
    }));
  };

  resize();
  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener("scroll", () => { scrollY = window.scrollY; }, { passive: true });

  let t = 0;
  const render = () => {
    t += 0.014;
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      const y = ((s.y - scrollY * 0.06 * s.depth) % h + h) % h;
      const alpha = 0.22 + 0.55 * (0.5 + 0.5 * Math.sin(t * (1 + s.depth) + s.phase));
      ctx.globalAlpha = alpha;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(render);
  };
  requestAnimationFrame(render);
}

/* ==========================================================================
   05. Hero Interactive 3D Fibonacci Particle Sphere (Perspective Canvas)
   ========================================================================== */

function initHeroSphere() {
  const canvas = document.getElementById("hero-sphere");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let size = 600;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let particles = [];
  let ringPoints = [];
  let mouseX = 0, mouseY = 0;
  let targetRotX = 0.22, targetRotY = 0;
  let rotX = 0.22, rotY = 0;
  let pulse = 0;
  let shockwaves = [];
  let scrollFactor = 0;
  let isVisible = true;
  let time = 0;

  const buildGeometry = () => {
    const count = isMobileViewport() ? 420 : 980;
    particles = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;
      particles.push({
        x, y, z,
        jitter: Math.random() * Math.PI * 2,
        size: Math.random() * 1.65 + 0.75,
        hueMix: (y + 1) * 0.5
      });
    }

    ringPoints = [];
    const tilts = [
      { rx: 1.15, rz: 0.35, r: 1.32, color: "rgba(54, 123, 255, 0.55)" },
      { rx: -0.95, rz: 0.7, r: 1.44, color: "rgba(139, 92, 246, 0.48)" },
      { rx: 0.35, rz: -0.5, r: 1.2, color: "rgba(232, 237, 247, 0.26)" }
    ];
    tilts.forEach((ring) => {
      const pts = [];
      for (let i = 0; i < 90; i++) {
        const a = (i / 90) * Math.PI * 2;
        pts.push({ a, ...ring });
      }
      ringPoints.push({ ring, pts });
    });
  };

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    size = Math.max(280, Math.min(rect.width || 600, rect.height || 600));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildGeometry();
  };

  resize();
  window.addEventListener("resize", resize, { passive: true });

  // Mouse parallax
  window.addEventListener("pointermove", (e) => {
    if (!isVisible) return;
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    targetRotY = mouseX * 0.6;
    targetRotX = 0.22 + mouseY * 0.45;
  }, { passive: true });

  // Playful click pulse ripple
  canvas.addEventListener("click", () => {
    pulse = 1;
    shockwaves.push({ r: 0.15, alpha: 0.9 });
  });

  // Scroll-driven subtle scale expansion (active inside the PC universe)
  window.addEventListener("scroll", () => {
    const track = document.getElementById("hero");
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const total = Math.max(1, rect.height - window.innerHeight);
    const p = clamp(-rect.top / total, 0, 1);
    scrollFactor = clamp((p - 0.52) / 0.48, 0, 1.2);
  }, { passive: true });

  // Pause rendering when hero is scrolled completely out of view
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
    }, { threshold: 0.02 }).observe(canvas);
  }

  const project = (x, y, z, radius, fov, cx, cy) => {
    const scale = fov / (fov + z * radius + radius * 2.4);
    return {
      sx: cx + x * radius * scale,
      sy: cy + y * radius * scale,
      scale,
      z
    };
  };

  const rotatePoint = (x, y, z, ax, ay) => {
    // Rotate around Y
    const cy = Math.cos(ay), sy = Math.sin(ay);
    const x1 = x * cy - z * sy;
    const z1 = x * sy + z * cy;
    // Rotate around X
    const cx = Math.cos(ax), sx = Math.sin(ax);
    const y2 = y * cx - z1 * sx;
    const z2 = y * sx + z1 * cx;
    return { x: x1, y: y2, z: z2 };
  };

  const renderFrame = () => {
    if (isVisible || prefersReducedMotion) {
      time += prefersReducedMotion ? 0 : 0.008;
      pulse = lerp(pulse, 0, 0.055);
      rotX = lerp(rotX, targetRotX, 0.04);
      rotY = lerp(rotY, targetRotY, 0.04);

      const cx = size * 0.5;
      const cy = size * 0.5;
      const baseRadius = size * 0.27 * (1 + scrollFactor * 0.25 + pulse * 0.09);
      const fov = size * 0.9;

      ctx.clearRect(0, 0, size, size);

      // Core volumetric halo
      const halo = ctx.createRadialGradient(cx, cy, baseRadius * 0.08, cx, cy, baseRadius * 1.9);
      halo.addColorStop(0, `rgba(54, 123, 255, ${0.26 + pulse * 0.22})`);
      halo.addColorStop(0.45, `rgba(139, 92, 246, ${0.14 + pulse * 0.1})`);
      halo.addColorStop(1, "rgba(8, 11, 20, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, baseRadius * 1.9, 0, Math.PI * 2);
      ctx.fill();

      // Subtle glowing orbital rings
      ringPoints.forEach(({ ring, pts }, idx) => {
        ctx.beginPath();
        pts.forEach((pt, i) => {
          const ang = pt.a + time * (idx % 2 === 0 ? 0.5 : -0.35);
          const lx = Math.cos(ang) * ring.r;
          const ly = Math.sin(ang) * ring.r * Math.cos(ring.rx);
          const lz = Math.sin(ang) * ring.r * Math.sin(ring.rx);
          const r = rotatePoint(lx, ly, lz, rotX * 0.6 + ring.rz * 0.3, rotY + time * 0.18);
          const p = project(r.x, r.y, r.z, baseRadius, fov, cx, cy);
          if (i === 0) ctx.moveTo(p.sx, p.sy);
          else ctx.lineTo(p.sx, p.sy);
        });
        ctx.closePath();
        ctx.strokeStyle = ring.color;
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // Project & depth-sort Fibonacci sphere particles
      const spinY = rotY + time * 0.48;
      const projected = particles.map((pt) => {
        const wave = 1 + Math.sin(time * 2.2 + pt.jitter) * 0.03 + pulse * 0.12 * Math.sin(pt.y * 5 + time * 6);
        const r = rotatePoint(pt.x * wave, pt.y * wave, pt.z * wave, rotX, spinY);
        const p = project(r.x, r.y, r.z, baseRadius, fov, cx, cy);
        return { ...p, size: pt.size, hueMix: pt.hueMix };
      });
      projected.sort((a, b) => a.z - b.z);

      for (const p of projected) {
        const depthAlpha = clamp((p.z + 1.25) / 2.25, 0.08, 1);
        const rr = Math.round(lerp(54, 155, p.hueMix));
        const gg = Math.round(lerp(123, 108, p.hueMix));
        const bb = Math.round(lerp(255, 250, p.hueMix));
        const radiusPx = Math.max(0.55, p.size * p.scale * 3.1);

        ctx.globalAlpha = depthAlpha * (0.45 + pulse * 0.35);
        ctx.fillStyle = depthAlpha > 0.85 ? "#E8EDF7" : `rgb(${rr}, ${gg}, ${bb})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, radiusPx, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Playful click shockwave rings
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.r += 0.045;
        sw.alpha -= 0.025;
        if (sw.alpha <= 0) {
          shockwaves.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(cx, cy, sw.r * size * 0.55, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(143, 183, 255, ${sw.alpha})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
    }

    if (!prefersReducedMotion) requestAnimationFrame(renderFrame);
  };

  renderFrame();
}

/* ==========================================================================
   05B. Interactive 3D Cartoon Studio Scene (Three.js) + Portal Dive Controller
   Starts focused behind Utsav's MacBook -> slowly orbits over 3.0s so BOTH
   his cartoon face and the glowing Mac screen ("EXPLORE ABOUT ME →") are
   clearly visible inside his cozy plant-filled coding studio!
   ========================================================================== */

function createMacScreenTexture() {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 640;
  const ctx = c.getContext("2d");

  const draw = (pulsePhase = 0) => {
    // Deep rich VS Code / macOS midnight backdrop
    const bg = ctx.createLinearGradient(0, 0, 1024, 640);
    bg.addColorStop(0, "#090f1f");
    bg.addColorStop(0.55, "#0d162c");
    bg.addColorStop(1, "#121029");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1024, 640);

    // Subtle radial electric glow behind CTA
    const aura = ctx.createRadialGradient(512, 395, 20, 512, 395, 360);
    aura.addColorStop(0, `rgba(54, 123, 255, ${0.34 + Math.sin(pulsePhase) * 0.08})`);
    aura.addColorStop(0.55, "rgba(139, 92, 246, 0.16)");
    aura.addColorStop(1, "rgba(9, 15, 31, 0)");
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, 1024, 640);

    // macOS top window bar + authentic MacBook Air center camera notch!
    ctx.fillStyle = "rgba(20, 29, 50, 0.94)";
    ctx.fillRect(0, 0, 1024, 52);
    ctx.fillStyle = "#080a0e";
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(436, 0, 152, 34, 12);
    else ctx.rect(436, 0, 152, 34);
    ctx.fill();
    // Subtle lens glint inside notch
    ctx.beginPath();
    ctx.arc(512, 16, 4.2, 0, Math.PI * 2);
    ctx.fillStyle = "#1b2b4a";
    ctx.fill();
    const dots = [
      { x: 34, color: "#FF5F57" },
      { x: 60, color: "#FEBC2E" },
      { x: 86, color: "#28C840" }
    ];
    dots.forEach((d) => {
      ctx.beginPath();
      ctx.arc(d.x, 26, 8, 0, Math.PI * 2);
      ctx.fillStyle = d.color;
      ctx.fill();
    });

    ctx.fillStyle = "#9BA8C5";
    ctx.font = "600 18px 'JetBrains Mono', monospace";
    ctx.textAlign = "right";
    ctx.fillText("utsav.dev · portfolio.tsx", 990, 32);

    // Crisp stylized code header
    ctx.textAlign = "left";
    ctx.font = "500 24px 'JetBrains Mono', monospace";
    const lines = [
      [["const ", "#C792EA"], ["developer", "#82AAFF"], [" = ", "#E2E8F0"], ['"Utsav Jha"', "#C3E88D"], [";", "#E2E8F0"]],
      [["const ", "#C792EA"], ["focus", "#82AAFF"], [" = [", "#E2E8F0"], ['"AI / ML"', "#F78C6C"], [", ", "#E2E8F0"], ['"Full-Stack"', "#F78C6C"], [", ", "#E2E8F0"], ['"3D Web"', "#F78C6C"], ["];", "#E2E8F0"]],
      [["// Ready to dive into the studio?", "#64748B"]]
    ];
    lines.forEach((tokens, row) => {
      let x = 72;
      const y = 112 + row * 42;
      ctx.fillStyle = "rgba(100,116,139,0.55)";
      ctx.fillText(String(row + 1).padStart(2, "0"), 28, y);
      tokens.forEach(([txt, color]) => {
        ctx.fillStyle = color;
        ctx.fillText(txt, x, y);
        x += ctx.measureText(txt).width;
      });
    });

    // Subtle divider line
    ctx.strokeStyle = "rgba(148, 163, 184, 0.16)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(64, 240);
    ctx.lineTo(960, 240);
    ctx.stroke();

    // Main bold glowing hero message on the MacBook screen
    ctx.textAlign = "center";
    ctx.fillStyle = "#93B8FF";
    ctx.font = "600 24px 'JetBrains Mono', monospace";
    ctx.fillText("✦  B.TECH CSE · DTU · BUILDER  ✦", 512, 300);

    // Big crisp glowing title
    ctx.shadowColor = "rgba(54, 123, 255, 0.72)";
    ctx.shadowBlur = 24;
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "800 64px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText("EXPLORE", 512, 380);
    ctx.fillStyle = "#A9C7FF";
    ctx.fillText("ABOUT ME →", 512, 452);
    ctx.shadowBlur = 0;

    // Subtle clean pill button without "click screen" instruction
    const bx = 336, by = 492, bw = 352, bh = 68, br = 34;
    const btnGrad = ctx.createLinearGradient(bx, by, bx + bw, by);
    btnGrad.addColorStop(0, "#367BFF");
    btnGrad.addColorStop(1, "#8B5CF6");
    ctx.fillStyle = btnGrad;
    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(bx, by, bw, bh, br);
    } else {
      ctx.rect(bx, by, bw, bh);
    }
    ctx.fill();

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 24px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText("CODE · CREATE · EXPLORE", 512, 534);

    // Blinking cursor accent
    if (Math.sin(pulsePhase * 2.2) > -0.1) {
      ctx.fillStyle = "#93B8FF";
      ctx.fillRect(508, 180, 12, 26);
    }

    // Bottom status bar
    ctx.fillStyle = "rgba(54, 123, 255, 0.16)";
    ctx.fillRect(0, 602, 1024, 38);
    ctx.fillStyle = "#93B8FF";
    ctx.font = "500 17px 'JetBrains Mono', monospace";
    ctx.textAlign = "left";
    ctx.fillText("● LIVE  ·  compiling ideas into reality...", 28, 627);
    ctx.textAlign = "right";
    ctx.fillText("UTF-8  ·  React / AI / 3D", 996, 627);
  };

  draw(0);
  return { canvas: c, draw };
}

function createGhibliToonGradient() {
  const c = document.createElement("canvas");
  c.width = 4;
  c.height = 1;
  const ctx = c.getContext("2d");
  // Soft 4-step hand-painted Studio Ghibli cel-shading ramp
  ctx.fillStyle = "#6e6e6e";
  ctx.fillRect(0, 0, 1, 1);
  ctx.fillStyle = "#a8a8a8";
  ctx.fillRect(1, 0, 1, 1);
  ctx.fillStyle = "#dadada";
  ctx.fillRect(2, 0, 1, 1);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(3, 0, 1, 1);
  return c;
}

function createWoodGrainTexture(baseHex = "#5b3a24", grainHex = "#3d2515") {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext("2d");
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 1024, 512);

  // Organic layered walnut wood grain fibers
  for (let y = 0; y < 512; y += 2) {
    const wave = Math.sin(y * 0.06) * 0.5 + Math.cos(y * 0.14) * 0.3;
    ctx.fillStyle = grainHex;
    ctx.globalAlpha = 0.08 + Math.abs(wave) * 0.14;
    ctx.fillRect(0, y, 1024, 1.5 + (Math.random() > 0.7 ? 1 : 0));
  }
  ctx.globalAlpha = 1;
  // Subtle natural plank knots & tonal bands
  for (let k = 0; k < 4; k++) {
    const gx = 120 + k * 240 + Math.random() * 80;
    const gy = 80 + Math.random() * 340;
    const grad = ctx.createRadialGradient(gx, gy, 4, gx, gy, 55);
    grad.addColorStop(0, "rgba(38, 21, 10, 0.28)");
    grad.addColorStop(1, "rgba(38, 21, 10, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(gx, gy, 72, 22, 0.05, 0, Math.PI * 2);
    ctx.fill();
  }
  return c;
}

function createWovenRugTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#1f2738";
  ctx.fillRect(0, 0, 512, 512);

  // Subtle woven fabric cross-hatch
  for (let i = 0; i < 512; i += 6) {
    ctx.fillStyle = i % 12 === 0 ? "rgba(255,255,255,0.045)" : "rgba(0,0,0,0.08)";
    ctx.fillRect(i, 0, 2, 512);
    ctx.fillRect(0, i, 512, 2);
  }
  // Subtle architectural border ring accent
  ctx.strokeStyle = "rgba(147, 184, 255, 0.14)";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(256, 256, 215, 0, Math.PI * 2);
  ctx.stroke();
  return c;
}

function createPlasterWallTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#1b2336";
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 3800; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? "rgba(255,255,255,0.025)" : "rgba(0,0,0,0.045)";
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 3, 3);
  }
  return c;
}

function createSkinTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  // Natural warm medium skin base
  ctx.fillStyle = "#c68963";
  ctx.fillRect(0, 0, 512, 512);
  // Subtle micro tonal variation & soft warmth
  for (let i = 0; i < 4800; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    ctx.fillStyle = Math.random() > 0.5 ? "rgba(235,172,135,0.06)" : "rgba(130,78,48,0.06)";
    ctx.fillRect(x, y, 2.5, 2.5);
  }
  return c;
}

function createIrisTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#160e0a";
  ctx.fillRect(0, 0, 256, 256);
  const g = ctx.createRadialGradient(128, 128, 26, 128, 128, 118);
  g.addColorStop(0, "#0b0706");
  g.addColorStop(0.32, "#0d0907");
  g.addColorStop(0.45, "#4c2c18");
  g.addColorStop(0.75, "#331c0f");
  g.addColorStop(1, "#160e0a");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(128, 128, 118, 0, Math.PI * 2);
  ctx.fill();
  // Subtle radial iris fibers
  ctx.save();
  ctx.translate(128, 128);
  for (let i = 0; i < 48; i++) {
    ctx.rotate((Math.PI * 2) / 48);
    ctx.fillStyle = i % 2 === 0 ? "rgba(130,82,45,0.22)" : "rgba(35,18,10,0.22)";
    ctx.fillRect(42, -1.5, 58, 2.5);
  }
  ctx.restore();
  return c;
}

function createGreyTeeTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");

  // Premium heather-grey cotton jersey base
  const g = ctx.createLinearGradient(0, 0, 512, 512);
  g.addColorStop(0, "#757d89");
  g.addColorStop(0.5, "#68707c");
  g.addColorStop(1, "#5f6773");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  // Fine knit cotton grain
  for (let i = 0; i < 8500; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    ctx.fillStyle = Math.random() > 0.5 ? "rgba(225,232,242,0.12)" : "rgba(42,48,58,0.13)";
    ctx.fillRect(x, y, 2, 1.2);
  }
  // Subtle soft cloth drape shadow folds
  for (let f = 0; f < 5; f++) {
    const fx = 60 + f * 96;
    const fg = ctx.createLinearGradient(fx - 26, 0, fx + 26, 0);
    fg.addColorStop(0, "rgba(0,0,0,0)");
    fg.addColorStop(0.5, "rgba(18,22,28,0.12)");
    fg.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = fg;
    ctx.fillRect(fx - 26, 0, 52, 512);
  }
  return c;
}

function createMagicKeyboardTexture() {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 410;
  const ctx = c.getContext("2d");

  // Anodized dark keyboard well
  ctx.fillStyle = "#111318";
  ctx.fillRect(0, 0, 1024, 410);

  const drawKey = (x, y, w, h, isTouchId = false) => {
    ctx.fillStyle = "#1e222b";
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x, y, w, h, 6);
    else ctx.rect(x, y, w, h);
    ctx.fill();
    // Subtle backlit key glyph / top rim
    ctx.strokeStyle = "rgba(210, 225, 255, 0.18)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    if (isTouchId) {
      ctx.beginPath();
      ctx.arc(x + w / 2, y + h / 2, 13, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(180, 198, 232, 0.55)";
      ctx.lineWidth = 2;
      ctx.stroke();
    } else {
      ctx.fillStyle = "rgba(220, 232, 255, 0.42)";
      ctx.fillRect(x + w * 0.28, y + h * 0.42, w * 0.44, 3);
    }
  };

  // Function row (14 keys including Touch ID)
  const fnW = 60, gap = 10;
  for (let i = 0; i < 14; i++) {
    drawKey(26 + i * (fnW + gap), 18, fnW, 44, i === 13);
  }
  // Main 4 rows of chiclet keys
  const rowCounts = [14, 14, 13, 12];
  rowCounts.forEach((count, r) => {
    const y = 74 + r * 62;
    const kw = (972 - (count - 1) * gap) / count;
    for (let i = 0; i < count; i++) {
      drawKey(26 + i * (kw + gap), y, kw, 52);
    }
  });
  // Bottom modifier & spacebar row
  const modWidths = [62, 62, 62, 82, 344, 82, 62, 152];
  let cx = 26;
  modWidths.forEach((mw) => {
    drawKey(cx, 326, mw, 56);
    cx += mw + 9;
  });
  return c;
}

function createNeonCodeTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 192;
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, 512, 192);
  ctx.font = "800 96px 'JetBrains Mono', monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.shadowColor = "#367BFF";
  ctx.shadowBlur = 28;
  ctx.fillStyle = "#9AC2FF";
  ctx.fillText("</>", 256, 98);
  return c;
}

function initStudio3DScene(canvas, { onEnterScreen, onOrbitStateChange }) {
  if (!canvas || !window.THREE) {
    console.warn("[Studio3D] Three.js unavailable — falling back gracefully.");
    return { setVisible: () => {}, replayOrbit: () => {} };
  }

  const THREE = window.THREE;
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance"
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#0c1322");
  scene.fog = new THREE.FogExp2("#0c1322", 0.085);

  const camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.1, 40);

  // ---- Lighting: Warm Cozy Studio + Cool Blue/Violet Coding Rim ----
  const hemiLight = new THREE.HemisphereLight("#c9dcff", "#2a201b", 0.95);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight("#fff2e0", 1.75);
  keyLight.position.set(2.4, 3.8, 1.8);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 0.5;
  keyLight.shadow.camera.far = 12;
  const d = 3.4;
  keyLight.shadow.camera.left = -d;
  keyLight.shadow.camera.right = d;
  keyLight.shadow.camera.top = d;
  keyLight.shadow.camera.bottom = -d;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  // Crisp cool electric-blue rim light sculpting hair strands, shoulders & headphone rings
  const rimBlue = new THREE.DirectionalLight("#6ea8ff", 1.55);
  rimBlue.position.set(-2.2, 2.3, -2.0);
  scene.add(rimBlue);

  // Soft warm cheek & studio fill light from the showcase camera side
  const faceFill = new THREE.PointLight("#ffe4c8", 1.15, 5.5, 1.5);
  faceFill.position.set(1.4, 1.48, -0.35);
  scene.add(faceFill);

  // Warm violet accent fill for cozy creator-studio mood
  const fillViolet = new THREE.PointLight("#9063ff", 1.1, 7, 1.5);
  fillViolet.position.set(-1.6, 1.9, 1.5);
  scene.add(fillViolet);

  // Glowing light emitted FROM the MacBook screen onto Utsav's face & hands
  const macScreenLight = new THREE.PointLight("#7cb0ff", 1.55, 2.6, 1.6);
  macScreenLight.position.set(-0.02, 1.08, 0.06);
  scene.add(macScreenLight);

  // Warm golden pool from the desk lamp (placed on far right rear — clear of starting camera!)
  const lampLight = new THREE.PointLight("#ffc77d", 1.85, 3.8, 1.7);
  lampLight.position.set(0.88, 1.36, -0.56);
  scene.add(lampLight);

  // Studio Ghibli-inspired soft painted toon gradient map
  const ghibliGrad = new THREE.CanvasTexture(createGhibliToonGradient());
  ghibliGrad.minFilter = THREE.NearestFilter;
  ghibliGrad.magFilter = THREE.NearestFilter;
  ghibliGrad.generateMipmaps = false;

  // ---- Shared Realistic PBR Materials ----
  const walnutTex = new THREE.CanvasTexture(createWoodGrainTexture("#5c3a24", "#361f11"));
  walnutTex.wrapS = THREE.RepeatWrapping;
  walnutTex.wrapT = THREE.RepeatWrapping;
  const slatTex = new THREE.CanvasTexture(createWoodGrainTexture("#744c31", "#462a17"));
  const plasterTex = new THREE.CanvasTexture(createPlasterWallTexture());
  plasterTex.wrapS = THREE.RepeatWrapping;
  plasterTex.wrapT = THREE.RepeatWrapping;
  plasterTex.repeat.set(2, 2);
  const rugTex = new THREE.CanvasTexture(createWovenRugTexture());

  const matFloor = new THREE.MeshStandardMaterial({ color: "#131924", roughness: 0.72, metalness: 0.12 });
  const matWall = new THREE.MeshStandardMaterial({ map: plasterTex, roughness: 0.92, metalness: 0.02 });
  const matWoodSlat = new THREE.MeshStandardMaterial({ map: slatTex, roughness: 0.56, metalness: 0.05 });
  const matWalnut = new THREE.MeshStandardMaterial({ map: walnutTex, roughness: 0.34, metalness: 0.08 });
  const matDarkMetal = new THREE.MeshStandardMaterial({ color: "#1f2430", roughness: 0.36, metalness: 0.72 });
  const matAluminum = new THREE.MeshStandardMaterial({ color: "#b6becb", roughness: 0.24, metalness: 0.88 });
  const matAluminumDark = new THREE.MeshStandardMaterial({ color: "#8e97a6", roughness: 0.28, metalness: 0.85 });
  // Premium Physically Based Materials (PBR) for character & clothing
  const skinTex = new THREE.CanvasTexture(createSkinTexture());
  const matSkin = new THREE.MeshPhysicalMaterial({
    map: skinTex,
    color: "#ffffff",
    roughness: 0.52,
    metalness: 0.0,
    clearcoat: 0.07,
    clearcoatRoughness: 0.65,
    sheen: 0.32,
    sheenColor: new THREE.Color("#e89b74"),
    sheenRoughness: 0.65
  });
  const matHair = new THREE.MeshPhysicalMaterial({
    color: "#181417",
    roughness: 0.42,
    metalness: 0.08,
    clearcoat: 0.18,
    clearcoatRoughness: 0.48
  });
  const matLip = new THREE.MeshPhysicalMaterial({
    color: "#965d4f",
    roughness: 0.44,
    clearcoat: 0.14,
    clearcoatRoughness: 0.5
  });
  const matLeafDark = new THREE.MeshStandardMaterial({ color: "#2d6a4f", roughness: 0.56, metalness: 0.04 });
  const matLeafBright = new THREE.MeshStandardMaterial({ color: "#4ea36b", roughness: 0.52, metalness: 0.04 });
  const matCeramic = new THREE.MeshStandardMaterial({ color: "#e6dfd5", roughness: 0.34, metalness: 0.04 });
  const matPants = new THREE.MeshPhysicalMaterial({
    color: "#22262e",
    roughness: 0.84,
    metalness: 0.02,
    sheen: 0.25,
    sheenRoughness: 0.85
  });
  const matChairMesh = new THREE.MeshStandardMaterial({ color: "#20242c", roughness: 0.78, metalness: 0.12 });
  const matDeskMat = new THREE.MeshStandardMaterial({ color: "#181d28", roughness: 0.92, metalness: 0.02 });

  const teeTex = new THREE.CanvasTexture(createGreyTeeTexture());
  teeTex.wrapS = THREE.RepeatWrapping;
  teeTex.wrapT = THREE.RepeatWrapping;
  const matGreyTee = new THREE.MeshPhysicalMaterial({
    map: teeTex,
    roughness: 0.82,
    metalness: 0.0,
    sheen: 0.58,
    sheenColor: new THREE.Color("#b4bcc8"),
    sheenRoughness: 0.75
  });

  // ---- Studio Diorama Base Floor & Rug ----
  const floor = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 3.6, 0.12, 48), matFloor);
  floor.position.y = -0.06;
  floor.receiveShadow = true;
  scene.add(floor);

  const rug = new THREE.Mesh(
    new THREE.CylinderGeometry(1.85, 1.85, 0.02, 48),
    new THREE.MeshStandardMaterial({ map: rugTex, roughness: 0.96, metalness: 0 })
  );
  rug.position.set(0.05, 0.01, 0.15);
  rug.receiveShadow = true;
  scene.add(rug);

  // Subtle glowing rim ring on the diorama floor
  const floorRing = new THREE.Mesh(
    new THREE.RingGeometry(3.52, 3.6, 64),
    new THREE.MeshBasicMaterial({ color: "#367BFF", transparent: true, opacity: 0.25, side: THREE.DoubleSide })
  );
  floorRing.rotation.x = -Math.PI / 2;
  floorRing.position.y = 0.005;
  scene.add(floorRing);

  // ---- Studio Corner Walls (Positioned behind Utsav so orbit from behind Mac is NEVER blocked!) ----
  const wallGroup = new THREE.Group();
  scene.add(wallGroup);

  // Back wall behind Utsav (+Z side)
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(5.2, 3.1, 0.12), matWall);
  backWall.position.set(-0.2, 1.55, 2.05);
  backWall.receiveShadow = true;
  wallGroup.add(backWall);

  // Left wall (-X side) forming a cozy L-shaped studio corner
  const sideWall = new THREE.Mesh(new THREE.BoxGeometry(0.12, 3.1, 4.1), matWall);
  sideWall.position.set(-2.35, 1.55, 0.05);
  sideWall.receiveShadow = true;
  wallGroup.add(sideWall);

  // Modern vertical wooden acoustic slats on the left wall
  for (let i = 0; i < 9; i++) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(0.05, 2.7, 0.09), matWoodSlat);
    slat.position.set(-2.27, 1.45, -1.2 + i * 0.22);
    slat.castShadow = true;
    wallGroup.add(slat);
  }

  // Glowing neon </> sign mounted on the back wall behind Utsav
  const neonPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(1.15, 0.44),
    new THREE.MeshBasicMaterial({
      map: new THREE.CanvasTexture(createNeonCodeTexture()),
      transparent: true,
      depthWrite: false
    })
  );
  neonPlane.position.set(0.55, 2.05, 1.97);
  neonPlane.rotation.y = Math.PI;
  wallGroup.add(neonPlane);

  // ---- Floating Bookshelf on Left Wall + Books + Trailing Pothos ----
  const shelfGroup = new THREE.Group();
  shelfGroup.position.set(-2.06, 1.52, 0.95);
  wallGroup.add(shelfGroup);

  const shelfBoard1 = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.05, 1.35), matWalnut);
  shelfBoard1.castShadow = true;
  shelfBoard1.receiveShadow = true;
  shelfGroup.add(shelfBoard1);

  const shelfBoard2 = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.05, 1.35), matWalnut);
  shelfBoard2.position.y = -0.52;
  shelfBoard2.castShadow = true;
  shelfGroup.add(shelfBoard2);

  // Colorful coding / AI / CS books
  const bookColors = ["#367BFF", "#8B5CF6", "#E5B95C", "#2A9D8F", "#E76F51", "#4C6EF5", "#D9485F"];
  for (let row = 0; row < 2; row++) {
    let zOff = -0.52;
    const baseY = row === 0 ? 0.025 : -0.495;
    for (let b = 0; b < 7; b++) {
      const h = 0.24 + (b % 3) * 0.055;
      const t = 0.055 + (b % 2) * 0.02;
      const book = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, h, t),
        new THREE.MeshStandardMaterial({ color: bookColors[(b + row * 3) % bookColors.length], roughness: 0.72 })
      );
      book.position.set(0.02, baseY + h / 2, zOff);
      book.rotation.x = b === 6 ? 0.14 : 0;
      book.castShadow = true;
      shelfGroup.add(book);
      zOff += t + 0.02;
    }
  }

  // Trailing pothos plant on top shelf
  const pothosPot = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.085, 0.18, 16), matCeramic);
  pothosPot.position.set(0.02, 0.115, 0.42);
  pothosPot.castShadow = true;
  shelfGroup.add(pothosPot);

  for (let i = 0; i < 12; i++) {
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 8), i % 2 === 0 ? matLeafDark : matLeafBright);
    leaf.scale.set(1.25, 0.28, 0.9);
    const a = (i / 12) * Math.PI * 2;
    const r = 0.09 + (i % 3) * 0.04;
    leaf.position.set(0.02 + Math.cos(a) * r, 0.22 + (i % 2) * 0.05, 0.42 + Math.sin(a) * r);
    leaf.rotation.set(0.3, a, 0.4);
    shelfGroup.add(leaf);
  }
  // Cascading vines hanging over the shelf edge
  for (let v = 0; v < 3; v++) {
    for (let k = 0; k < 5; k++) {
      const vl = new THREE.Mesh(new THREE.SphereGeometry(0.055 - k * 0.005, 8, 8), k % 2 === 0 ? matLeafBright : matLeafDark);
      vl.scale.set(1.2, 0.24, 0.85);
      vl.position.set(0.19 + k * 0.012, 0.12 - k * 0.12, 0.34 + v * 0.1);
      vl.rotation.set(0.6, v * 0.8, -0.5);
      shelfGroup.add(vl);
    }
  }

  // Subtle minimalist framed art print on the left wall (headphones now worn on head!)
  const artFrame = new THREE.Mesh(
    new THREE.BoxGeometry(0.03, 0.52, 0.42),
    matDarkMetal
  );
  artFrame.position.set(-2.26, 1.54, -0.15);
  wallGroup.add(artFrame);
  const artCanvas = new THREE.Mesh(
    new THREE.PlaneGeometry(0.36, 0.46),
    new THREE.MeshStandardMaterial({ color: "#1d2a44", roughness: 0.8 })
  );
  artCanvas.position.set(-2.242, 1.54, -0.15);
  artCanvas.rotation.y = Math.PI / 2;
  wallGroup.add(artCanvas);

  // Tall corner potted plant (lush studio greenery!)
  const makeCornerPlant = (x, z, scale = 1) => {
    const pg = new THREE.Group();
    pg.position.set(x, 0, z);
    pg.scale.setScalar(scale);
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.18, 0.42, 20), matCeramic);
    pot.position.y = 0.21;
    pot.castShadow = true;
    pot.receiveShadow = true;
    pg.add(pot);
    const soil = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.22, 0.04, 18),
      new THREE.MeshStandardMaterial({ color: "#3b2c20", roughness: 1 })
    );
    soil.position.y = 0.41;
    pg.add(soil);

    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2 + 0.2;
      const h = 0.65 + (i % 3) * 0.22;
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.018, h, 8), matLeafDark);
      stem.position.set(Math.cos(a) * 0.08, 0.42 + h / 2, Math.sin(a) * 0.08);
      stem.rotation.z = -Math.cos(a) * 0.24;
      stem.rotation.x = Math.sin(a) * 0.24;
      pg.add(stem);

      const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), i % 2 === 0 ? matLeafBright : matLeafDark);
      leaf.scale.set(1.35, 0.12, 0.78);
      leaf.position.set(Math.cos(a) * (0.24 + (i % 2) * 0.08), 0.42 + h, Math.sin(a) * (0.24 + (i % 2) * 0.08));
      leaf.rotation.set(0.32 * Math.sin(a), -a, -0.35 * Math.cos(a));
      leaf.castShadow = true;
      pg.add(leaf);
    }
    scene.add(pg);
  };
  makeCornerPlant(-1.72, 1.48, 1.08);
  makeCornerPlant(1.35, 1.42, 0.92);

  // ---- Cool Modern Walnut Studio Desk ----
  const deskGroup = new THREE.Group();
  deskGroup.position.set(-0.08, 0, -0.34);
  scene.add(deskGroup);

  const tabletop = new THREE.Mesh(new THREE.BoxGeometry(2.46, 0.075, 1.02), matWalnut);
  tabletop.position.y = 0.745;
  tabletop.castShadow = true;
  tabletop.receiveShadow = true;
  deskGroup.add(tabletop);

  // Glowing electric blue/violet LED edge strip along back edge of desk
  const deskLed = new THREE.Mesh(
    new THREE.BoxGeometry(2.38, 0.018, 0.018),
    new THREE.MeshBasicMaterial({ color: "#4f8cff" })
  );
  deskLed.position.set(0, 0.72, -0.515);
  deskGroup.add(deskLed);

  // Matte black steel legs
  [-1.08, 1.08].forEach((lx) => {
    [-0.36, 0.36].forEach((lz) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.72, 0.06), matDarkMetal);
      leg.position.set(lx, 0.36, lz);
      leg.castShadow = true;
      deskGroup.add(leg);
    });
    const crossbar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.045, 0.76), matDarkMetal);
    crossbar.position.set(lx, 0.08, 0);
    deskGroup.add(crossbar);
  });

  // Dark felt desk mat
  const deskMat = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.008, 0.58), matDeskMat);
  deskMat.position.set(0.05, 0.786, 0.06);
  deskMat.receiveShadow = true;
  deskGroup.add(deskMat);

  // Small desk succulent pot (tucked cleanly forward-left so opening view stays clear!)
  const succPot = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.06, 0.11, 16), matCeramic);
  succPot.position.set(-0.92, 0.838, 0.32);
  succPot.castShadow = true;
  deskGroup.add(succPot);
  for (let i = 0; i < 6; i++) {
    const petal = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.08, 7), matLeafBright);
    const a = (i / 6) * Math.PI * 2;
    petal.position.set(-0.92 + Math.cos(a) * 0.032, 0.915, 0.32 + Math.sin(a) * 0.032);
    petal.rotation.set(Math.sin(a) * 0.55, 0, -Math.cos(a) * 0.55);
    deskGroup.add(petal);
  }

  // Modern warm desk lamp (far RIGHT rear corner — zero overlap with starting laptop view!)
  const lampGroup = new THREE.Group();
  lampGroup.position.set(0.96, 0.785, -0.22);
  lampGroup.rotation.y = Math.PI; // Shade aims warmly toward desk & Utsav!
  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.025, 20), matDarkMetal);
  lampGroup.add(lampBase);
  const lampStem = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.016, 0.54, 12), matDarkMetal);
  lampStem.position.set(0, 0.27, 0);
  lampStem.rotation.z = -0.18;
  lampGroup.add(lampStem);
  const lampShade = new THREE.Mesh(
    new THREE.ConeGeometry(0.13, 0.16, 20, 1, true),
    new THREE.MeshStandardMaterial({ color: "#272d3b", roughness: 0.4, metalness: 0.65, side: THREE.DoubleSide })
  );
  lampShade.position.set(0.1, 0.53, 0.06);
  lampShade.rotation.z = -0.45;
  lampGroup.add(lampShade);
  const bulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.048, 12, 12),
    new THREE.MeshBasicMaterial({ color: "#ffe3ad" })
  );
  bulb.position.set(0.1, 0.49, 0.06);
  lampGroup.add(bulb);
  deskGroup.add(lampGroup);

  // Ceramic coffee mug + rising animated steam
  const mugGroup = new THREE.Group();
  mugGroup.position.set(0.76, 0.785, 0.12);
  const coaster = new THREE.Mesh(
    new THREE.CylinderGeometry(0.068, 0.068, 0.01, 18),
    new THREE.MeshStandardMaterial({ color: "#8e6644", roughness: 0.9 })
  );
  mugGroup.add(coaster);
  const mugBody = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.046, 0.12, 24), matCeramic);
  mugBody.position.y = 0.065;
  mugBody.castShadow = true;
  mugGroup.add(mugBody);
  // Rich espresso / coffee liquid inside mug
  const coffee = new THREE.Mesh(
    new THREE.CircleGeometry(0.046, 20),
    new THREE.MeshStandardMaterial({ color: "#2c180c", roughness: 0.12, metalness: 0.18 })
  );
  coffee.rotation.x = -Math.PI / 2;
  coffee.position.y = 0.124;
  mugGroup.add(coffee);
  const mugHandle = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.009, 8, 16), matCeramic);
  mugHandle.position.set(0.054, 0.066, 0);
  mugGroup.add(mugHandle);
  deskGroup.add(mugGroup);

  const steamPuffs = [];
  for (let i = 0; i < 4; i++) {
    const puff = new THREE.Mesh(
      new THREE.SphereGeometry(0.022, 8, 8),
      new THREE.MeshBasicMaterial({ color: "#e8edf7", transparent: true, opacity: 0.22 })
    );
    puff.userData.offset = i * 0.25;
    mugGroup.add(puff);
    steamPuffs.push(puff);
  }

  // Smartphone on angled minimal stand
  const phoneGroup = new THREE.Group();
  phoneGroup.position.set(0.56, 0.785, -0.14);
  phoneGroup.rotation.y = -0.35;
  const pStand = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.015, 0.11), matDarkMetal);
  phoneGroup.add(pStand);
  const pBody = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.165, 0.012), matDarkMetal);
  pBody.position.set(0, 0.088, -0.01);
  pBody.rotation.x = -0.25;
  phoneGroup.add(pBody);
  const pScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.074, 0.148),
    new THREE.MeshBasicMaterial({ color: "#2b59c3" })
  );
  pScreen.position.set(0, 0.088, -0.003);
  pScreen.rotation.x = -0.25;
  phoneGroup.add(pScreen);
  deskGroup.add(phoneGroup);

  // ---- Ultra-Thin MacBook Air M6 (Flat-Edge Unibody, Notch, Magic Keyboard, Mirror Logo) ----
  const macGroup = new THREE.Group();
  macGroup.position.set(-0.26, 0.789, -0.22);
  macGroup.rotation.y = 1.05; // Bisects Utsav & end camera so BOTH clearly see the glowing screen!
  scene.add(macGroup);

  const matMacAir = new THREE.MeshStandardMaterial({
    color: "#c8d0dc",   // Iconic MacBook Air brushed Sky-Silver anodized aluminum
    roughness: 0.22,
    metalness: 0.90
  });
  const matMacEdge = new THREE.MeshStandardMaterial({
    color: "#aeb7c6",
    roughness: 0.25,
    metalness: 0.88
  });

  // Razor-thin flat-edged unibody base chassis (signature modern MacBook Air silhouette!)
  const macBase = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.012, 0.46), matMacAir);
  macBase.position.y = 0.008;
  macBase.castShadow = true;
  macBase.receiveShadow = true;
  macGroup.add(macBase);

  // Subtle dark rubber feet underneath so it sits crisply on the desk mat
  [[-0.29, -0.18], [0.29, -0.18], [-0.29, 0.18], [0.29, 0.18]].forEach(([fx, fz]) => {
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.004, 12), matDarkMetal);
    foot.position.set(fx, 0.002, fz);
    macGroup.add(foot);
  });

  // MagSafe 3 + Dual Thunderbolt / USB-C ports on left edge
  [-0.14, -0.075, -0.02].forEach((pz, idx) => {
    const port = new THREE.Mesh(
      new THREE.BoxGeometry(0.004, 0.0045, idx === 0 ? 0.028 : 0.018),
      new THREE.MeshBasicMaterial({ color: "#0c0e13" })
    );
    port.position.set(-0.341, 0.008, pz);
    macGroup.add(port);
  });

  // Real Magic Keyboard layout with individual chiclet keys & Touch ID ring
  const kbTex = new THREE.CanvasTexture(createMagicKeyboardTexture());
  const kbWell = new THREE.Mesh(
    new THREE.PlaneGeometry(0.59, 0.236),
    new THREE.MeshStandardMaterial({ map: kbTex, roughness: 0.55, metalness: 0.15 })
  );
  kbWell.rotation.x = -Math.PI / 2;
  kbWell.position.set(0, 0.0148, -0.048);
  macGroup.add(kbWell);

  // Large flush Force Touch glass trackpad
  const trackpad = new THREE.Mesh(
    new THREE.PlaneGeometry(0.24, 0.14),
    new THREE.MeshStandardMaterial({ color: "#b6bfce", roughness: 0.18, metalness: 0.72 })
  );
  trackpad.rotation.x = -Math.PI / 2;
  trackpad.position.set(0, 0.0148, 0.142);
  macGroup.add(trackpad);

  // Ultra-thin front thumb-opening notch lip
  const thumbNotch = new THREE.Mesh(
    new THREE.BoxGeometry(0.11, 0.004, 0.008),
    new THREE.MeshBasicMaterial({ color: "#68707d" })
  );
  thumbNotch.position.set(0, 0.011, 0.228);
  macGroup.add(thumbNotch);

  // Ultra-Thin Hinged Display Lid (0.0065m razor profile!)
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, 0.013, -0.226);
  lidPivot.rotation.x = -0.22;
  macGroup.add(lidPivot);

  const macLid = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.44, 0.007), matMacAir);
  macLid.position.set(0, 0.22, 0);
  macLid.castShadow = true;
  lidPivot.add(macLid);

  // Edge-to-edge sleek black glass bezel facing Utsav (+Z local)
  const macBezel = new THREE.Mesh(
    new THREE.BoxGeometry(0.668, 0.428, 0.0025),
    new THREE.MeshStandardMaterial({ color: "#090b0f", roughness: 0.16, metalness: 0.25 })
  );
  macBezel.position.set(0, 0.22, 0.0045);
  lidPivot.add(macBezel);

  // Crisp glowing Liquid Retina display reading "EXPLORE ABOUT ME →" with camera notch
  const screenPainter = createMacScreenTexture();
  const screenTexture = new THREE.CanvasTexture(screenPainter.canvas);
  if (THREE.SRGBColorSpace) {
    screenTexture.colorSpace = THREE.SRGBColorSpace;
  } else if (THREE.sRGBEncoding) {
    screenTexture.encoding = THREE.sRGBEncoding;
  }
  const macScreenMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.642, 0.402),
    new THREE.MeshBasicMaterial({ map: screenTexture })
  );
  macScreenMesh.position.set(0, 0.222, 0.0062);
  macScreenMesh.name = "macbookScreen";
  lidPivot.add(macScreenMesh);

  // Clean minimalist brushed aluminum back lid (no logo — ultra-sleek unibody!)

  // Seamless recessed dark hinge bar
  const macHinge = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.48, 16), matDarkMetal);
  macHinge.rotation.z = Math.PI / 2;
  macHinge.position.set(0, 0.014, -0.226);
  macGroup.add(macHinge);

  // Subtle rim highlight along flat lid edges
  const lidTrim = new THREE.Mesh(new THREE.BoxGeometry(0.681, 0.003, 0.008), matMacEdge);
  lidTrim.position.set(0, 0.44, 0);
  lidPivot.add(lidTrim);

  // ---- Black Ergonomic Mesh Office Chair ----
  const chairGroup = new THREE.Group();
  chairGroup.position.set(0.18, 0, 0.56);
  chairGroup.rotation.y = 0.34;
  scene.add(chairGroup);

  // 5-star caster base
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.032, 0.34), matDarkMetal);
    arm.position.set(Math.sin(a) * 0.16, 0.07, Math.cos(a) * 0.16);
    arm.rotation.y = a;
    arm.castShadow = true;
    chairGroup.add(arm);
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.026, 12), matDarkMetal);
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(Math.sin(a) * 0.31, 0.032, Math.cos(a) * 0.31);
    chairGroup.add(wheel);
  }
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.038, 0.44, 16), matDarkMetal);
  stem.position.y = 0.28;
  chairGroup.add(stem);

  // Contoured cushioned seat
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.09, 0.52), matChairMesh);
  seat.position.set(0, 0.52, 0);
  seat.castShadow = true;
  seat.receiveShadow = true;
  chairGroup.add(seat);

  // Curved backrest + headrest
  const backrest = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.62, 0.065), matChairMesh);
  backrest.position.set(0, 0.88, 0.24);
  backrest.rotation.x = -0.1;
  backrest.castShadow = true;
  chairGroup.add(backrest);

  const headrest = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.06), matChairMesh);
  headrest.position.set(0, 1.31, 0.26);
  headrest.rotation.x = 0.15;
  chairGroup.add(headrest);

  // Armrests
  [-0.31, 0.31].forEach((ax) => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.22, 0.04), matDarkMetal);
    post.position.set(ax, 0.63, 0.04);
    chairGroup.add(post);
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.035, 0.26), matDarkMetal);
    pad.position.set(ax, 0.74, 0.0);
    chairGroup.add(pad);
  });

  // ---- Premium Semi-Realistic Stylized 3D Character (Animated-Film PBR Quality) ----
  const charGroup = new THREE.Group();
  charGroup.position.set(0.18, 0.56, 0.52);
  charGroup.rotation.y = -0.42;
  scene.add(charGroup);

  // Legs (smooth high-segment dark fitted trousers + rounded sneakers)
  [-0.112, 0.112].forEach((lx) => {
    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.076, 0.44, 24), matPants);
    thigh.rotation.x = Math.PI / 2;
    thigh.position.set(lx, 0.04, -0.18);
    thigh.castShadow = true;
    charGroup.add(thigh);
    const knee = new THREE.Mesh(new THREE.SphereGeometry(0.076, 20, 16), matPants);
    knee.position.set(lx, 0.035, -0.37);
    charGroup.add(knee);
    const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.058, 0.42, 24), matPants);
    shin.position.set(lx, -0.18, -0.36);
    shin.castShadow = true;
    charGroup.add(shin);
    const shoe = new THREE.Mesh(
      new THREE.SphereGeometry(0.09, 20, 16),
      new THREE.MeshPhysicalMaterial({ color: "#e4e8f0", roughness: 0.46, clearcoat: 0.12 })
    );
    shoe.scale.set(0.72, 0.46, 1.32);
    shoe.position.set(lx, -0.41, -0.41);
    charGroup.add(shoe);
  });

  // Torso (anatomically sculpted LatheGeometry with waist taper, ribcage & shoulders!)
  const torsoGroup = new THREE.Group();
  torsoGroup.position.set(0, 0.06, 0);
  charGroup.add(torsoGroup);

  const torsoProfile = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.182, 0.0),
    new THREE.Vector2(0.188, 0.10),
    new THREE.Vector2(0.194, 0.22),
    new THREE.Vector2(0.214, 0.36),
    new THREE.Vector2(0.224, 0.45),
    new THREE.Vector2(0.186, 0.515),
    new THREE.Vector2(0.118, 0.538),
    new THREE.Vector2(0.072, 0.542)
  ];
  const torsoGeo = new THREE.LatheGeometry(torsoProfile, 40);
  const torso = new THREE.Mesh(torsoGeo, matGreyTee);
  torso.scale.set(1.16, 1.0, 0.72);
  torso.castShadow = true;
  torso.receiveShadow = true;
  torsoGroup.add(torso);

  // Subtle shoulder seams & trapezius slope
  [-0.218, 0.218].forEach((sx) => {
    const deltoid = new THREE.Mesh(new THREE.SphereGeometry(0.094, 24, 20), matGreyTee);
    deltoid.scale.set(1.06, 0.88, 0.86);
    deltoid.position.set(sx, 0.455, -0.01);
    deltoid.castShadow = true;
    torsoGroup.add(deltoid);
  });

  // Ribbed crew-neck collar + double-stitch seam ring
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.104, 0.018, 16, 36), matGreyTee);
  collar.rotation.x = Math.PI / 2 - 0.12;
  collar.position.set(0, 0.532, -0.012);
  torsoGroup.add(collar);
  const stitchRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.118, 0.0028, 8, 36),
    new THREE.MeshStandardMaterial({ color: "#4e5561", roughness: 0.9 })
  );
  stitchRing.rotation.x = Math.PI / 2 - 0.12;
  stitchRing.position.set(0, 0.525, -0.012);
  torsoGroup.add(stitchRing);

  // Anatomical neck with subtle taper
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.074, 0.165, 28), matSkin);
  neck.position.set(0, 0.585, -0.01);
  neck.castShadow = true;
  torsoGroup.add(neck);

  // Head Group (high-res sculpted human proportions & confident slight smile!)
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.765, -0.02);
  headGroup.rotation.x = 0.095;
  torsoGroup.add(headGroup);

  // Smooth high-resolution cranium
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.168, 48, 40), matSkin);
  head.scale.set(0.91, 1.11, 0.98);
  head.castShadow = true;
  head.receiveShadow = true;
  headGroup.add(head);

  // Defined sculpted jawline & rounded chin
  const jawGeo = new THREE.LatheGeometry([
    new THREE.Vector2(0.0, -0.172),
    new THREE.Vector2(0.044, -0.166),
    new THREE.Vector2(0.088, -0.132),
    new THREE.Vector2(0.126, -0.078),
    new THREE.Vector2(0.146, -0.015)
  ], 36);
  const jaw = new THREE.Mesh(jawGeo, matSkin);
  jaw.scale.set(0.94, 1.0, 0.92);
  jaw.position.set(0, 0.0, -0.018);
  jaw.castShadow = true;
  headGroup.add(jaw);

  // Subtle cheekbone & brow ridge sculpting for depth under studio rim light
  [-0.078, 0.078].forEach((cx) => {
    const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.056, 20, 16), matSkin);
    cheek.scale.set(1.1, 0.72, 0.65);
    cheek.position.set(cx, -0.028, -0.118);
    headGroup.add(cheek);
  });

  // Sculpted Ears (helix outer rim + earlobe)
  [-0.156, 0.156].forEach((ex) => {
    const side = ex > 0 ? 1 : -1;
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.036, 18, 16), matSkin);
    ear.scale.set(0.42, 0.92, 0.76);
    ear.position.set(ex, 0.002, 0.012);
    headGroup.add(ear);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.028, 0.006, 10, 18, Math.PI * 1.25), matSkin);
    rim.rotation.y = Math.PI / 2;
    rim.rotation.x = side * 0.1;
    rim.position.set(ex + side * 0.006, 0.006, 0.012);
    headGroup.add(rim);
  });

  // ---- Layered Realistic Hair With Individual Curved Locks ----
  const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.173, 40, 32), matHair);
  hairCap.scale.set(0.93, 0.92, 1.01);
  hairCap.position.set(0, 0.048, 0.022);
  hairCap.castShadow = true;
  headGroup.add(hairCap);

  // Subtle back tapered hair fullness (looks super polished from 360°!)
  const hairBack = new THREE.Mesh(new THREE.SphereGeometry(0.155, 28, 22), matHair);
  hairBack.scale.set(0.92, 0.85, 0.72);
  hairBack.position.set(0, 0.018, 0.088);
  headGroup.add(hairBack);

  // 16 layered sculpted hair strands sweeping naturally across the crown & forehead
  for (let i = 0; i < 16; i++) {
    const t = i / 15;
    const xOff = (t - 0.5) * 0.21;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(xOff * 0.82, 0.10 + (1 - Math.abs(t - 0.5) * 1.6) * 0.06, -0.115),
      new THREE.Vector3(xOff * 0.92 + 0.025, 0.178 + Math.sin(t * Math.PI) * 0.03, -0.025),
      new THREE.Vector3(xOff * 0.88 + 0.038, 0.168, 0.085),
      new THREE.Vector3(xOff * 0.78 + 0.03, 0.105, 0.165)
    ]);
    const strandGeo = new THREE.TubeGeometry(curve, 14, 0.022 - Math.abs(t - 0.5) * 0.012, 8, false);
    const strand = new THREE.Mesh(strandGeo, matHair);
    strand.castShadow = true;
    headGroup.add(strand);
  }

  // Sculpted Nose Bridge, Tip & Subtle Nostrils
  const noseBridge = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.022, 0.072, 18), matSkin);
  noseBridge.position.set(0, 0.008, -0.160);
  noseBridge.rotation.x = 0.24;
  headGroup.add(noseBridge);
  const noseTip = new THREE.Mesh(new THREE.SphereGeometry(0.021, 18, 16), matSkin);
  noseTip.scale.set(0.95, 0.88, 1.18);
  noseTip.position.set(0, -0.022, -0.174);
  headGroup.add(noseTip);
  [-0.014, 0.014].forEach((nx) => {
    const nostril = new THREE.Mesh(new THREE.SphereGeometry(0.011, 12, 10), matSkin);
    nostril.scale.set(0.9, 0.68, 1.1);
    nostril.position.set(nx, -0.028, -0.164);
    headGroup.add(nostril);
  });

  // ---- Realistic Detailed Eyes (Textured Iris, Eyelid Rims, Catchlights, Curved Brows) ----
  const irisTex = new THREE.CanvasTexture(createIrisTexture());
  const eyeGroups = [];
  [-0.054, 0.054].forEach((ex) => {
    const side = ex > 0 ? 1 : -1;
    const eg = new THREE.Group();
    eg.position.set(ex, 0.026, -0.152);

    const sclera = new THREE.Mesh(
      new THREE.SphereGeometry(0.022, 22, 18),
      new THREE.MeshPhysicalMaterial({ color: "#f3f5f8", roughness: 0.14, clearcoat: 0.85, clearcoatRoughness: 0.1 })
    );
    sclera.scale.set(1.16, 0.68, 0.56);
    eg.add(sclera);

    const iris = new THREE.Mesh(
      new THREE.CircleGeometry(0.0125, 24),
      new THREE.MeshBasicMaterial({ map: irisTex })
    );
    iris.rotation.y = Math.PI;
    iris.position.set(0, -0.001, -0.0128);
    eg.add(iris);

    // Subtle cornea double catchlight glints
    const glint1 = new THREE.Mesh(
      new THREE.SphereGeometry(0.0028, 8, 8),
      new THREE.MeshBasicMaterial({ color: "#ffffff" })
    );
    glint1.position.set(0.0038, 0.0038, -0.0145);
    eg.add(glint1);
    const glint2 = new THREE.Mesh(
      new THREE.SphereGeometry(0.0014, 8, 8),
      new THREE.MeshBasicMaterial({ color: "#cfe0ff" })
    );
    glint2.position.set(-0.0035, -0.0028, -0.0142);
    eg.add(glint2);

    // Subtle upper & lower eyelid crease arcs
    const upperLid = new THREE.Mesh(
      new THREE.TorusGeometry(0.022, 0.0032, 8, 20, Math.PI * 0.92),
      new THREE.MeshStandardMaterial({ color: "#2d1e17", roughness: 0.8 })
    );
    upperLid.scale.set(1.15, 0.7, 0.8);
    upperLid.rotation.z = 0.13;
    upperLid.position.set(0, 0.003, -0.010);
    eg.add(upperLid);

    headGroup.add(eg);
    eyeGroups.push(eg);

    // Naturally arched eyebrows built from curved TubeGeometry
    const browCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(ex - side * 0.026, 0.062, -0.151),
      new THREE.Vector3(ex + side * 0.004, 0.071, -0.156),
      new THREE.Vector3(ex + side * 0.032, 0.063, -0.145)
    ]);
    const brow = new THREE.Mesh(new THREE.TubeGeometry(browCurve, 12, 0.0062, 8, false), matHair);
    headGroup.add(brow);
  });

  // Subtle sculpted mustache following upper lip contour
  const stacheCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.032, -0.064, -0.150),
    new THREE.Vector3(-0.012, -0.056, -0.158),
    new THREE.Vector3(0.0, -0.058, -0.160),
    new THREE.Vector3(0.012, -0.056, -0.158),
    new THREE.Vector3(0.032, -0.064, -0.150)
  ]);
  headGroup.add(new THREE.Mesh(new THREE.TubeGeometry(stacheCurve, 16, 0.0048, 8, false), matHair));

  // Realistic relaxed lips with slight confident smile
  const upperLipCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.028, -0.074, -0.150),
    new THREE.Vector3(-0.008, -0.071, -0.159),
    new THREE.Vector3(0.0, -0.073, -0.160),
    new THREE.Vector3(0.008, -0.071, -0.159),
    new THREE.Vector3(0.028, -0.074, -0.150)
  ]);
  headGroup.add(new THREE.Mesh(new THREE.TubeGeometry(upperLipCurve, 16, 0.0046, 8, false), matLip));

  const lowerLipCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.024, -0.077, -0.150),
    new THREE.Vector3(0.0, -0.083, -0.159),
    new THREE.Vector3(0.024, -0.077, -0.150)
  ]);
  headGroup.add(new THREE.Mesh(new THREE.TubeGeometry(lowerLipCurve, 14, 0.0062, 10, false), matLip));

  // ---- Premium Manufactured Matte-Black Over-Ear Headphones (High-Res PBR) ----
  const wornHp = new THREE.Group();
  headGroup.add(wornHp);

  const matHpShell = new THREE.MeshPhysicalMaterial({
    color: "#171a20",
    roughness: 0.30,
    metalness: 0.38,
    clearcoat: 0.38,
    clearcoatRoughness: 0.28
  });
  const matHpLeather = new THREE.MeshPhysicalMaterial({
    color: "#111317",
    roughness: 0.62,
    metalness: 0.04,
    sheen: 0.22,
    sheenRoughness: 0.72
  });
  const matHpTitanium = new THREE.MeshStandardMaterial({
    color: "#9aa4b4",
    roughness: 0.20,
    metalness: 0.94
  });

  // Outer headband arc + plush inner cushion pad
  const headband = new THREE.Mesh(new THREE.TorusGeometry(0.180, 0.020, 20, 48, Math.PI * 1.06), matHpShell);
  headband.position.set(0, 0.036, 0.008);
  headband.rotation.z = -0.095;
  headband.castShadow = true;
  wornHp.add(headband);

  const bandPad = new THREE.Mesh(new THREE.TorusGeometry(0.168, 0.012, 14, 36, Math.PI * 0.76), matHpLeather);
  bandPad.position.set(0, 0.038, 0.008);
  bandPad.rotation.z = 0.38;
  wornHp.add(bandPad);

  // Left & Right precision earcups with dual chamfered metallic rings
  [-0.178, 0.178].forEach((hx) => {
    const side = hx > 0 ? 1 : -1;
    // Brushed titanium slider & yoke pivot
    const slider = new THREE.Mesh(new THREE.BoxGeometry(0.010, 0.092, 0.020), matHpTitanium);
    slider.position.set(hx * 0.96, 0.056, 0.008);
    wornHp.add(slider);
    const yokePivot = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.036, 16), matHpTitanium);
    yokePivot.rotation.x = Math.PI / 2;
    yokePivot.position.set(hx * 0.98, 0.014, 0.008);
    wornHp.add(yokePivot);

    // Plush oval memory-foam leather cushion
    const cushion = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.023, 20, 36), matHpLeather);
    cushion.rotation.y = Math.PI / 2;
    cushion.scale.set(0.86, 1.18, 1);
    cushion.position.set(hx - side * 0.01, -0.004, 0.01);
    wornHp.add(cushion);

    // Anodized matte-black earcup shell
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.056, 0.044, 36), matHpShell);
    cup.rotation.z = Math.PI / 2;
    cup.scale.set(1.16, 1, 0.86);
    cup.position.set(hx + side * 0.008, -0.004, 0.01);
    cup.castShadow = true;
    wornHp.add(cup);

    // Outer precision brushed metallic ring + inner micro accent ring
    const ringOuter = new THREE.Mesh(new THREE.TorusGeometry(0.048, 0.0042, 12, 36), matHpTitanium);
    ringOuter.rotation.y = Math.PI / 2;
    ringOuter.scale.set(0.86, 1.14, 1);
    ringOuter.position.set(hx + side * 0.030, -0.004, 0.01);
    wornHp.add(ringOuter);

    const ringInner = new THREE.Mesh(new THREE.TorusGeometry(0.028, 0.0022, 10, 28), matHpTitanium);
    ringInner.rotation.y = Math.PI / 2;
    ringInner.scale.set(0.86, 1.14, 1);
    ringInner.position.set(hx + side * 0.031, -0.004, 0.01);
    wornHp.add(ringInner);
  });

  // ---- Articulated Arms, Hands With Fingers & Detailed Steel Wristwatch ----
  const leftHandPivot = new THREE.Group();
  const rightHandPivot = new THREE.Group();

  const buildArm = (side, handPivot) => {
    const sx = side * 0.242;
    // Fitted grey tee sleeve + subtle stitched cuff rim
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.063, 0.22, 24), matGreyTee);
    sleeve.position.set(sx, 0.388, -0.052);
    sleeve.rotation.x = 0.56;
    sleeve.rotation.z = side * 0.18;
    sleeve.castShadow = true;
    torsoGroup.add(sleeve);

    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.063, 0.005, 10, 24), matGreyTee);
    cuff.position.set(sx * 0.96, 0.30, -0.115);
    cuff.rotation.x = 0.56 + Math.PI / 2;
    torsoGroup.add(cuff);

    // Smooth elbow joint
    const elbow = new THREE.Mesh(new THREE.SphereGeometry(0.050, 18, 16), matSkin);
    elbow.position.set(sx * 0.95, 0.278, -0.13);
    torsoGroup.add(elbow);

    // Tapered forearm reaching naturally toward MacBook Air M6 keyboard
    const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.038, 0.30, 22), matSkin);
    forearm.position.set(sx * 0.86, 0.266, -0.268);
    forearm.rotation.x = 1.48;
    forearm.rotation.z = -side * 0.22;
    forearm.castShadow = true;
    torsoGroup.add(forearm);

    // Detailed stainless-steel wristwatch on left wrist
    if (side === -1) {
      const watchStrap = new THREE.Mesh(
        new THREE.TorusGeometry(0.041, 0.0085, 10, 24),
        matHpTitanium
      );
      watchStrap.position.set(sx * 0.78, 0.258, -0.355);
      watchStrap.rotation.y = Math.PI / 2 - 0.12;
      torsoGroup.add(watchStrap);

      const watchCase = new THREE.Mesh(
        new THREE.CylinderGeometry(0.022, 0.022, 0.011, 24),
        matHpTitanium
      );
      watchCase.position.set(sx * 0.78, 0.296, -0.355);
      torsoGroup.add(watchCase);

      const watchDial = new THREE.Mesh(
        new THREE.CircleGeometry(0.0185, 22),
        new THREE.MeshBasicMaterial({ color: "#121826" })
      );
      watchDial.rotation.x = -Math.PI / 2;
      watchDial.position.set(sx * 0.78, 0.3025, -0.355);
      torsoGroup.add(watchDial);
    }

    // Anatomical Hand (Palm + 4 Articulated Fingers + Opposable Thumb!)
    handPivot.position.set(sx * 0.70, 0.248, -0.415);
    const palm = new THREE.Mesh(new THREE.SphereGeometry(0.040, 18, 14), matSkin);
    palm.scale.set(1.06, 0.48, 1.18);
    palm.castShadow = true;
    handPivot.add(palm);

    for (let f = 0; f < 4; f++) {
      const fx = (f - 1.5) * 0.019;
      const len = f === 1 || f === 2 ? 0.056 : 0.046;
      const finger = new THREE.Mesh(new THREE.CylinderGeometry(0.0078, 0.0062, len, 12), matSkin);
      finger.rotation.x = Math.PI / 2 + 0.18;
      finger.position.set(fx, -0.004, -0.042 - len * 0.35);
      handPivot.add(finger);
    }
    const thumb = new THREE.Mesh(new THREE.CylinderGeometry(0.0085, 0.007, 0.042, 12), matSkin);
    thumb.rotation.x = Math.PI / 2 + 0.12;
    thumb.rotation.z = side * 0.65;
    thumb.position.set(-side * 0.042, -0.006, -0.022);
    handPivot.add(thumb);

    torsoGroup.add(handPivot);
  };
  buildArm(-1, leftHandPivot);
  buildArm(1, rightHandPivot);

  // ---- Floating Subtle Ambient Studio Dust / Glow Motes ----
  const moteCount = 65;
  const motePos = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    motePos[i * 3] = (Math.random() - 0.5) * 4.4;
    motePos[i * 3 + 1] = 0.35 + Math.random() * 2.4;
    motePos[i * 3 + 2] = (Math.random() - 0.5) * 3.8;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute("position", new THREE.BufferAttribute(motePos, 3));
  const motePoints = new THREE.Points(
    moteGeo,
    new THREE.PointsMaterial({
      color: "#9ac2ff",
      size: 0.032,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  scene.add(motePoints);

  // ---- 2-Second Hold Behind MacBook Air M6 + Slow 5.5s Orbital Rotation ----
  // 0.0s -> 2.0s: Holds steady focusing on the sleek back of the MacBook Air M6 while coding
  // 2.0s -> 7.5s: Slowly & smoothly orbits to a CLOSER dramatic 3/4 portrait showcase!
  const lookTarget = new THREE.Vector3(0.04, 1.12, 0.22);
  const START_ANGLE = -2.09;   // Dead-on behind MacBook Air lid (-X, -Z)
  const END_ANGLE = -4.34;     // Sweeps smoothly across front of desk to (+X, -Z) showcase!
  const START_RADIUS = 1.62;
  const END_RADIUS = 1.62;     // Closer cinematic hero framing so facial, hair & headphone PBR details POP!
  const START_Y = 1.24;
  const END_Y = 1.32;
  const HOLD_DURATION = 2000;  // 2 full seconds hold on entry!
  const ORBIT_DURATION = 5500; // Silky slow 5.5-second rotation!

  let orbitStart = performance.now();
  let isOrbiting = true;
  let lastPhase = "";
  let userOffsetAzimuth = 0;
  let userOffsetPolar = 0;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragMoved = false;
  let visible = true;
  let lastScreenDraw = 0;

  const easeInOutCubic = (t) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const updateOrbitStateUI = (phase) => {
    if (phase === lastPhase) return;
    lastPhase = phase;
    isOrbiting = phase !== "done";
    if (onOrbitStateChange) onOrbitStateChange(phase);
  };
  updateOrbitStateUI("holding");

  const replayOrbit = () => {
    userOffsetAzimuth = 0;
    userOffsetPolar = 0;
    orbitStart = performance.now();
    lastPhase = "";
    updateOrbitStateUI("holding");
  };

  // Resize handler
  const resize = () => {
    const parent = canvas.parentElement;
    const w = Math.max(1, parent?.clientWidth || window.innerWidth);
    const h = Math.max(1, parent?.clientHeight || window.innerHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Slightly pull back on narrow mobile portrait viewports so full desk & Utsav stay framed
    camera.fov = w < 720 ? 52 : 40;
    camera.updateProjectionMatrix();
  };
  resize();
  window.addEventListener("resize", resize, { passive: true });

  // Pointer drag to gently inspect the studio + raycast click on MacBook screen!
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();

  const updatePointerNdc = (e) => {
    const rect = canvas.getBoundingClientRect();
    pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  };

  canvas.addEventListener("pointerdown", (e) => {
    isDragging = true;
    dragMoved = false;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    canvas.setPointerCapture?.(e.pointerId);
  });

  canvas.addEventListener("pointermove", (e) => {
    updatePointerNdc(e);
    if (isDragging) {
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      if (Math.hypot(dx, dy) > 4) dragMoved = true;
      userOffsetAzimuth = clamp(userOffsetAzimuth - dx * 0.005, -2.4, 2.4);
      userOffsetPolar = clamp(userOffsetPolar + dy * 0.004, -0.35, 0.55);
      dragStartX = e.clientX;
      dragStartY = e.clientY;
    } else {
      raycaster.setFromCamera(pointerNdc, camera);
      const hit = raycaster.intersectObject(macScreenMesh, false);
      canvas.classList.toggle("is-hovering-mac", hit.length > 0);
    }
  });

  canvas.addEventListener("pointerup", (e) => {
    isDragging = false;
    if (!dragMoved) {
      updatePointerNdc(e);
      raycaster.setFromCamera(pointerNdc, camera);
      if (raycaster.intersectObject(macScreenMesh, false).length > 0 && onEnterScreen) {
        onEnterScreen();
      }
    }
  });

  canvas.addEventListener("pointerleave", () => {
    isDragging = false;
    canvas.classList.remove("is-hovering-mac");
  });

  // Main render loop (pauses cleanly when scrolled out of hero!)
  const animate = (now) => {
    requestAnimationFrame(animate);
    if (!visible) return;

    const tSec = now * 0.001;

    // 1. Compute 2s hold + 5.5s slow smooth orbital camera progression
    const elapsed = now - orbitStart;
    let rawP = 0;
    if (elapsed < HOLD_DURATION) {
      rawP = 0;
      updateOrbitStateUI("holding");
    } else if (elapsed < HOLD_DURATION + ORBIT_DURATION) {
      rawP = (elapsed - HOLD_DURATION) / ORBIT_DURATION;
      updateOrbitStateUI("rotating");
    } else {
      rawP = 1;
      updateOrbitStateUI("done");
    }
    const easedP = easeInOutCubic(rawP);

    const baseAzimuth = lerp(START_ANGLE, END_ANGLE, easedP);
    const gentleDrift = !isOrbiting && !isDragging ? Math.sin(tSec * 0.45) * 0.07 : 0;
    const az = baseAzimuth + userOffsetAzimuth + gentleDrift;
    const rad = lerp(START_RADIUS, END_RADIUS, easedP) + Math.abs(userOffsetPolar) * 0.15;
    const camY = clamp(lerp(START_Y, END_Y, easedP) + userOffsetPolar, 0.72, 2.35);

    camera.position.set(
      lookTarget.x + Math.sin(az) * rad,
      camY,
      lookTarget.z + Math.cos(az) * rad
    );
    camera.lookAt(lookTarget);

    // 2. Alive cartoon character animations (typing, breathing, blinking!)
    torsoGroup.position.y = 0.06 + Math.sin(tSec * 2.1) * 0.008;
    headGroup.rotation.x = 0.12 + Math.sin(tSec * 1.4) * 0.025;
    headGroup.rotation.y = Math.sin(tSec * 0.7) * 0.06;

    // Subtle alternating typing finger/hand motion
    leftHandPivot.position.y = 0.25 + Math.abs(Math.sin(tSec * 7.5)) * 0.016;
    rightHandPivot.position.y = 0.25 + Math.abs(Math.sin(tSec * 7.5 + 1.4)) * 0.016;

    // Natural occasional eye blink
    const blinkCycle = tSec % 4.2;
    const eyeScaleY = blinkCycle > 4.02 ? 0.12 : 1;
    eyeGroups.forEach((eg) => { eg.scale.y = eyeScaleY; });

    // 3. Animated coffee steam wisps
    steamPuffs.forEach((puff) => {
      const sp = (tSec * 0.35 + puff.userData.offset) % 1;
      puff.position.set(Math.sin(sp * 6 + puff.userData.offset * 10) * 0.016, 0.14 + sp * 0.26, 0);
      puff.scale.setScalar(0.6 + sp * 1.35);
      puff.material.opacity = Math.sin(sp * Math.PI) * 0.28;
    });

    // 4. Gently pulse the MacBook screen canvas (~12fps for zero overhead)
    if (now - lastScreenDraw > 85) {
      lastScreenDraw = now;
      screenPainter.draw(tSec * 2.2);
      screenTexture.needsUpdate = true;
    }

    // 5. Gentle drifting studio dust motes
    motePoints.rotation.y = tSec * 0.04;

    renderer.render(scene, camera);
  };

  requestAnimationFrame(animate);

  return {
    setVisible: (v) => { visible = v; },
    replayOrbit
  };
}

function initCinemaStudioRotation({ onOrbitStateChange }) {
  const rig = document.getElementById("cinemaOrbitRig");
  const backShot = document.getElementById("cinemaShotBack");
  const midShot = document.getElementById("cinemaShotMid");
  const frontShot = document.getElementById("cinemaShotFront");
  const sweep = document.getElementById("cinemaLightSweep");

  if (!rig || !backShot || !frontShot) {
    return { setVisible: () => {}, replayOrbit: () => {} };
  }

  const HOLD_DURATION = 2000;   // 2 full seconds hold on Shot 1 (behind clean MacBook Air)
  const ROTATE_DURATION = 6000; // Silky slow 6.0-second continuous 3-frame 3D camera sweep!
  const easeInOutSine = (t) => -(Math.cos(Math.PI * t) - 1) / 2;
  const smoothstep = (edge0, edge1, x) => {
    const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
  };

  let startTime = performance.now();
  let lastPhase = "";
  let visible = true;
  let tiltX = 0, tiltY = 0;
  let targetTiltX = 0, targetTiltY = 0;

  const setPhase = (phase) => {
    if (phase === lastPhase) return;
    lastPhase = phase;
    if (onOrbitStateChange) onOrbitStateChange(phase);
  };

  const replayOrbit = () => {
    startTime = performance.now();
    lastPhase = "";
    setPhase("holding");
  };

  // Gentle interactive 3D parallax tilt with pointer movement
  window.addEventListener("pointermove", (e) => {
    if (!visible) return;
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    targetTiltY = nx * 3.6;
    targetTiltX = -ny * 2.4;
  }, { passive: true });

  const tick = (now) => {
    requestAnimationFrame(tick);
    if (!visible) return;

    tiltX = lerp(tiltX, targetTiltX, 0.08);
    tiltY = lerp(tiltY, targetTiltY, 0.08);

    const elapsed = now - startTime;
    let raw = 0;
    if (elapsed < HOLD_DURATION) {
      raw = 0;
      setPhase("holding");
    } else if (elapsed < HOLD_DURATION + ROTATE_DURATION) {
      raw = (elapsed - HOLD_DURATION) / ROTATE_DURATION;
      setPhase("rotating");
    } else {
      raw = 1;
      setPhase("done");
    }

    const e = easeInOutSine(raw);

    // Subtle alive Ken Burns breathing drift during hold & landing
    const breath = Math.sin(now * 0.00065) * 0.009;
    // Continuous silky 3D camera sweep arc across the full 6-second orbit
    const orbitYaw = Math.sin(e * Math.PI) * -9.5;
    const orbitScale = 1.04 + Math.sin(e * Math.PI) * 0.04;

    rig.style.transform =
      `rotateX(${tiltX.toFixed(2)}deg) rotateY(${(tiltY + orbitYaw).toFixed(2)}deg) scale(${(orbitScale + breath).toFixed(3)})`;

    // Smooth overlapping 3-frame weights (no abrupt jumps!)
    const wBack = 1 - smoothstep(0.08, 0.54, e);
    const wMid = smoothstep(0.08, 0.46, e) * (1 - smoothstep(0.54, 0.92, e));
    const wFront = smoothstep(0.50, 0.94, e);

    // Gentle continuous horizontal parallax drift so motion NEVER stalls
    backShot.style.opacity = wBack.toFixed(3);
    backShot.style.transform = `translate3d(${(-e * 3.8).toFixed(2)}%, 0, 0) scale(${(1.03 + e * 0.03).toFixed(3)})`;

    if (midShot) {
      midShot.style.opacity = wMid.toFixed(3);
      midShot.style.transform = `translate3d(${((0.5 - e) * 3.6).toFixed(2)}%, 0, 0) scale(${(1.05 + Math.sin(e * Math.PI) * 0.02).toFixed(3)})`;
    }

    frontShot.style.opacity = wFront.toFixed(3);
    frontShot.style.transform = `translate3d(${((1 - e) * 3.8).toFixed(2)}%, 0, 0) scale(${(1.06 - e * 0.03).toFixed(3)})`;

    // Soft electric-blue / warm golden studio light sweep mid-rotation
    if (sweep) {
      const peak = Math.sin(e * Math.PI);
      sweep.style.opacity = (peak * 0.42).toFixed(3);
      sweep.style.transform = `translate3d(${(-35 + e * 70).toFixed(1)}%, 0, 0)`;
    }
  };

  setPhase("holding");
  requestAnimationFrame(tick);

  return {
    setVisible: (v) => { visible = v; },
    replayOrbit
  };
}

function initHeroPortalDive(scrollToPosition) {
  const track = document.getElementById("hero");
  const photoStage = document.getElementById("portalPhotoStage");
  const introOverlay = document.getElementById("portalIntroOverlay");
  const universe = document.getElementById("heroUniverse");
  const popItems = Array.from(document.querySelectorAll(".hero-pop"));
  const enterBtn = document.getElementById("btnEnterScreen");
  const replayBtn = document.getElementById("btnReplayDive");

  if (!track || !universe) return;

  // Pop up the "Explore About Me" button smoothly after 3.0 seconds (zero overlap!)
  if (introOverlay) {
    setTimeout(() => {
      introOverlay.classList.add("is-revealed");
    }, prefersReducedMotion ? 0 : 3000);
  }

  const rocketOverlay = document.getElementById("rocketTransition");
  const rocketCountdown = document.getElementById("rocketCountdown");
  let isRocketFlying = false;

  const goToPortfolio = () => {
    if (isRocketFlying) return;
    const destY = track.offsetTop + (track.offsetHeight - window.innerHeight) * 0.88;

    // Respect reduced motion or missing overlay
    if (prefersReducedMotion || !rocketOverlay) {
      triggerHaptic(10);
      scrollToPosition(destY, 0.75);
      return;
    }

    isRocketFlying = true;
    triggerHaptic([12, 30, 18]);

    // Restart the 3-second rocket launch animation
    rocketOverlay.classList.remove("is-launching");
    void rocketOverlay.offsetWidth;
    rocketOverlay.classList.add("is-launching");
    rocketOverlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    let remaining = 3;
    if (rocketCountdown) rocketCountdown.textContent = String(remaining);
    const cdTimer = setInterval(() => {
      remaining = Math.max(0, remaining - 1);
      if (rocketCountdown) rocketCountdown.textContent = String(remaining);
    }, 950);

    // Jump cleanly underneath the rocket overlay around 2.4s so the portfolio greets you instantly
    setTimeout(() => {
      window.scrollTo(0, destY);
      targetP = 0.88;
      smoothP = 0.88;
      lastP = -1;
      if (!rafId) rafId = requestAnimationFrame(renderDive);
    }, 2400);

    // Fade out rocket overlay right at 3.0 seconds
    setTimeout(() => {
      clearInterval(cdTimer);
      rocketOverlay.classList.remove("is-launching");
      rocketOverlay.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      isRocketFlying = false;
    }, 3000);
  };

  const backToStudio = () => {
    triggerHaptic(8);
    scrollToPosition(0, 0.75);
  };

  enterBtn?.addEventListener("click", goToPortfolio);
  replayBtn?.addEventListener("click", backToStudio);

  if (prefersReducedMotion) {
    universe.classList.add("is-interactive");
    universe.style.opacity = "1";
    universe.style.transform = "none";
    popItems.forEach((el) => {
      el.style.opacity = "1";
      el.style.transform = "none";
    });
    return;
  }

  let targetP = 0;
  let smoothP = 0;
  let rafId = 0;
  let lastP = -1;

  // Clean cross-fade transition (NO rotation, NO screen zoom!)
  function renderDive() {
    rafId = 0;
    smoothP = lerp(smoothP, targetP, 0.2);

    if (Math.abs(smoothP - lastP) > 0.0005) {
      lastP = smoothP;

      const stageAlpha = clamp(1 - (smoothP - 0.12) / 0.34, 0, 1);
      if (photoStage) {
        photoStage.style.opacity = stageAlpha.toFixed(3);
        photoStage.style.visibility = stageAlpha <= 0.01 ? "hidden" : "visible";
        photoStage.style.pointerEvents = stageAlpha > 0.2 ? "auto" : "none";
      }

      const uniProg = clamp((smoothP - 0.22) / 0.36, 0, 1);
      const uniEased = 1 - Math.pow(1 - uniProg, 3);
      universe.style.opacity = uniEased.toFixed(3);
      universe.style.transform = "none";
      universe.classList.toggle("is-interactive", uniProg > 0.25);

      popItems.forEach((el, idx) => {
        const start = 0.28 + idx * 0.04;
        const itemP = clamp((smoothP - start) / 0.24, 0, 1);
        const eased = 1 - Math.pow(1 - itemP, 3);
        el.style.opacity = eased.toFixed(3);
        el.style.transform = `translate3d(0, ${((1 - eased) * 18).toFixed(1)}px, 0)`;
      });
    }

    if (Math.abs(smoothP - targetP) > 0.001) {
      rafId = requestAnimationFrame(renderDive);
    }
  }

  const readScroll = () => {
    const rect = track.getBoundingClientRect();
    const total = Math.max(1, rect.height - window.innerHeight);
    targetP = clamp(-rect.top / total, 0, 1);
    if (!rafId) rafId = requestAnimationFrame(renderDive);
  };
  window.addEventListener("scroll", readScroll, { passive: true });
  readScroll();
}

/* ==========================================================================
   05C. Legacy helpers retained unused for safety
   ========================================================================== */
function _unusedHeroPortalDiveLegacy(scrollToPosition) {
  const track = document.getElementById("hero");
  const photoStage = document.getElementById("portalPhotoStage");
  const photoFrame = document.getElementById("portalPhotoFrame");
  const studioCanvas = document.getElementById("studio3dCanvas");
  const introOverlay = document.getElementById("portalIntroOverlay");
  const flash = document.getElementById("portalFlash");
  const universe = document.getElementById("heroUniverse");
  const popItems = Array.from(document.querySelectorAll(".hero-pop"));
  const enterBtn = document.getElementById("btnEnterScreen");
  const replayBtn = document.getElementById("btnReplayDive");
  const replayOrbitBtn = document.getElementById("btnReplayOrbit");
  const orbitStatusLabel = document.getElementById("orbitStatusLabel");

  if (!track || !photoFrame || !universe) return;

  const rocketOverlay = document.getElementById("rocketTransition");
  const rocketCountdown = document.getElementById("rocketCountdown");
  let isRocketFlying = false;

  const diveIntoScreen = () => {
    if (isRocketFlying) return;
    const destY = track.offsetTop + (track.offsetHeight - window.innerHeight) * 0.88;

    // Respect reduced motion or missing overlay
    if (prefersReducedMotion || !rocketOverlay) {
      triggerHaptic(10);
      scrollToPosition(destY, 0.8);
      return;
    }

    isRocketFlying = true;
    triggerHaptic([12, 30, 18]);

    // Restart clean 3-second rocket launch animation
    rocketOverlay.classList.remove("is-launching");
    void rocketOverlay.offsetWidth;
    rocketOverlay.classList.add("is-launching");
    rocketOverlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    let remaining = 3;
    if (rocketCountdown) rocketCountdown.textContent = String(remaining);
    const cdTimer = setInterval(() => {
      remaining = Math.max(0, remaining - 1);
      if (rocketCountdown) rocketCountdown.textContent = String(remaining);
    }, 950);

    // Jump cleanly underneath the rocket overlay around 2.4s so the hero universe greets you instantly on fade-out
    setTimeout(() => {
      window.scrollTo(0, destY);
      targetP = 0.88;
      smoothP = 0.88;
      lastP = -1;
      wake();
    }, 2400);

    // Fade out rocket overlay right at 3.0 seconds
    setTimeout(() => {
      clearInterval(cdTimer);
      rocketOverlay.classList.remove("is-launching");
      rocketOverlay.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      isRocketFlying = false;
    }, 3000);
  };

  // Mount the cinema-grade Pixar/Blender 3D studio rotation (2s hold -> slow 3D orbit)!
  const studio = initCinemaStudioRotation({
    onOrbitStateChange: (phase) => {
      const isRotating = phase === "rotating";
      if (replayOrbitBtn) replayOrbitBtn.classList.toggle("is-orbiting", isRotating);
      if (orbitStatusLabel) {
        if (phase === "holding") orbitStatusLabel.textContent = "HOLDING VIEW · 2s";
        else if (phase === "rotating") orbitStatusLabel.textContent = "ROTATING SLOWLY…";
        else orbitStatusLabel.textContent = "REPLAY 3D ORBIT";
      }
    }
  });

  replayOrbitBtn?.addEventListener("click", () => {
    triggerHaptic(8);
    studio.replayOrbit();
  });

  if (prefersReducedMotion) {
    universe.classList.add("is-interactive");
    universe.style.opacity = "1";
    universe.style.transform = "none";
    popItems.forEach((el) => {
      el.style.opacity = "1";
      el.style.transform = "none";
    });
    return;
  }

  let targetP = 0;
  let smoothP = 0;
  let rafId = 0;
  let lastP = -1;
  let isTrackVisible = true;

  function renderDive() {
    rafId = 0;
    smoothP = lerp(smoothP, targetP, 0.2);

    if (Math.abs(smoothP - lastP) > 0.0005) {
      lastP = smoothP;

      // 1. 3D studio stage zooms smoothly forward toward the MacBook screen
      const zoomProg = clamp(smoothP / 0.62, 0, 1);
      const easedZoom = Math.pow(zoomProg, 1.5);
      const scale = 1 + easedZoom * 1.45;
      photoFrame.style.transform = `scale(${scale.toFixed(3)})`;

      // Opening overlay fades out right as zoom begins
      const introAlpha = clamp(1 - smoothP * 5.2, 0, 1);
      if (introOverlay) {
        introOverlay.style.opacity = introAlpha.toFixed(3);
        introOverlay.style.transform = `translate3d(0, ${((1 - introAlpha) * 20).toFixed(1)}px, 0)`;
      }

      const photoStageAlpha = clamp(1 - (smoothP - 0.36) / 0.26, 0, 1);
      if (photoStage) {
        photoStage.style.opacity = photoStageAlpha.toFixed(3);
        photoStage.style.visibility = photoStageAlpha <= 0.01 ? "hidden" : "visible";
        photoStage.style.pointerEvents = photoStageAlpha > 0.3 ? "auto" : "none";
        studio.setVisible(isTrackVisible && photoStageAlpha > 0.01);
      }

      const bloomPeak = Math.sin(clamp((smoothP - 0.3) / 0.32, 0, 1) * Math.PI);
      if (flash) {
        flash.style.opacity = (bloomPeak * 0.68).toFixed(3);
        flash.style.transform = `scale(${(0.75 + bloomPeak * 0.65).toFixed(3)})`;
      }

      const uniProg = clamp((smoothP - 0.44) / 0.32, 0, 1);
      const uniEased = 1 - Math.pow(1 - uniProg, 3);
      universe.style.opacity = uniEased.toFixed(3);
      universe.style.transform = `scale(${(0.86 + uniEased * 0.14).toFixed(3)})`;
      universe.classList.toggle("is-interactive", uniProg > 0.35);

      popItems.forEach((el, idx) => {
        const start = 0.48 + idx * 0.045;
        const itemP = clamp((smoothP - start) / 0.22, 0, 1);
        const eased = 1 - Math.pow(1 - itemP, 3);
        el.style.opacity = eased.toFixed(3);
        el.style.transform = `translate3d(0, ${((1 - eased) * 26).toFixed(1)}px, 0)`;
      });
    }

    if (Math.abs(smoothP - targetP) > 0.001) {
      wake();
    }
  }

  function wake() {
    if (!rafId) rafId = requestAnimationFrame(renderDive);
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      isTrackVisible = entries[0]?.isIntersecting ?? true;
      studio.setVisible(isTrackVisible);
      if (isTrackVisible) wake();
    }, { threshold: 0, rootMargin: "120px 0px" }).observe(track);
  }

  const replayDive = () => {
    triggerHaptic(8);
    scrollToPosition(0, 1.0);
    setTimeout(() => studio.replayOrbit(), 650);
  };

  enterBtn?.addEventListener("click", diveIntoScreen);
  replayBtn?.addEventListener("click", replayDive);

  const readScroll = () => {
    const rect = track.getBoundingClientRect();
    const total = Math.max(1, rect.height - window.innerHeight);
    targetP = clamp(-rect.top / total, 0, 1);
    wake();
  };
  window.addEventListener("scroll", readScroll, { passive: true });
  readScroll();
}

/* ==========================================================================
   06. Three Continuous Cinematic Scenes (Seedance 2.0 Video + Procedural Fallback)
   ========================================================================== */

function initCinematicScenes(registerProgress) {
  const scenes = [
    { id: "origin", track: document.getElementById("scene-origin"), draw: drawSceneOrigin },
    { id: "builder", track: document.getElementById("scene-builder"), draw: drawSceneBuilder },
    { id: "horizon", track: document.getElementById("scene-horizon"), draw: drawSceneHorizon }
  ];

  scenes.forEach((scene) => {
    if (!scene.track) return;
    const video = scene.track.querySelector(`[data-scene-video="${scene.id}"]`);
    const canvas = scene.track.querySelector(".scene-canvas");
    const ctx = canvas ? canvas.getContext("2d") : null;
    const beats = Array.from(scene.track.querySelectorAll(".scene-beat"));
    const fill = scene.track.querySelector(".scene-scrub-fill");

    let w = window.innerWidth, h = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    let targetP = 0;
    let smoothP = 0;
    let videoReady = false;
    let active = false;

    const resize = () => {
      if (!canvas || !ctx) return;
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      w = canvas.clientWidth || window.innerWidth;
      h = canvas.clientHeight || window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    // Optional Higgsfield Seedance 2.0 MP4 auto-activation once enabled
    const src = SITE_CONFIG.videos[scene.id];
    if (video && SITE_CONFIG.videosEnabled && src && !prefersReducedMotion && !(navigator.connection?.saveData)) {
      video.src = src;
      video.addEventListener("loadedmetadata", () => {
        videoReady = Number.isFinite(video.duration) && video.duration > 0;
        if (videoReady) {
          video.classList.add("is-ready");
          console.info(`[Universe] Activated Seedance video for Scene "${scene.id}": ${src}`);
        }
      }, { once: true });
      video.addEventListener("error", () => {
        videoReady = false;
      }, { once: true });
    }

    const updateBeats = (p) => {
      const n = beats.length;
      if (!n) return;
      const seg = 1 / n;
      beats.forEach((beat, idx) => {
        const start = idx * seg;
        const end = start + seg;
        const mid = (start + end) * 0.5;
        const dist = Math.abs(p - mid) / (seg * 0.56);
        const vis = clamp(1 - dist, 0, 1);
        const eased = Math.pow(vis, 0.85);
        beat.style.opacity = eased.toFixed(3);
        const slide = (p < mid ? 1 : -1) * (1 - eased) * 26;
        beat.style.transform = `translateY(${slide.toFixed(1)}px) scale(${(0.96 + eased * 0.04).toFixed(3)})`;
      });
    };

    const drawLoop = (now) => {
      if (active) {
        smoothP = prefersReducedMotion ? targetP : lerp(smoothP, targetP, 0.12);
        if (fill) fill.style.width = `${(smoothP * 100).toFixed(1)}%`;
        updateBeats(smoothP);

        if (videoReady && video.duration) {
          const desired = clamp(smoothP * video.duration, 0, Math.max(0, video.duration - 0.05));
          if (Math.abs(video.currentTime - desired) > 0.03) {
            video.currentTime = desired;
          }
        } else if (ctx) {
          scene.draw(ctx, w, h, smoothP, now * 0.001);
        }
      }
      if (!prefersReducedMotion) requestAnimationFrame(drawLoop);
    };

    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        active = entries[0]?.isIntersecting ?? false;
        if (active && prefersReducedMotion && ctx) {
          scene.draw(ctx, w, h, 0.32, 0);
        }
      }, { threshold: 0, rootMargin: "120px 0px" }).observe(scene.track);
    } else {
      active = true;
    }

    // Seed initial frame
    if (ctx) scene.draw(ctx, w, h, 0.08, 0);
    updateBeats(prefersReducedMotion ? 0.15 : 0);
    if (!prefersReducedMotion) requestAnimationFrame(drawLoop);

    registerProgress(scene.track, (progress) => {
      targetP = clamp(progress, 0, 1);
    });
  });
}

/* --- Scene 01: THE ORIGIN (Particle Globe → Himalayas → 4.0 Gold Medallion → Portal) --- */
function drawSceneOrigin(ctx, w, h, p, t) {
  ctx.clearRect(0, 0, w, h);

  // Sky gradient shifts from void midnight to cool Himalayan twilight dawn
  const dawn = Math.sin(clamp((p - 0.15) / 0.7, 0, 1) * Math.PI);
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, "#080B14");
  bg.addColorStop(0.55, `rgba(18, 30, 62, ${0.4 + dawn * 0.5})`);
  bg.addColorStop(1, "#080B14");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const cx = w * 0.5;
  const horizonY = h * 0.62;

  // Stage A: Particle Planet (p: 0 → 0.45)
  const planetVis = clamp(1 - (p - 0.25) * 3.2, 0, 1);
  if (planetVis > 0.02) {
    const r = Math.min(w, h) * (0.06 + p * 0.55);
    const py = h * 0.46;
    const g = ctx.createRadialGradient(cx, py, r * 0.1, cx, py, r * 1.6);
    g.addColorStop(0, `rgba(54, 123, 255, ${0.38 * planetVis})`);
    g.addColorStop(0.5, `rgba(139, 92, 246, ${0.18 * planetVis})`);
    g.addColorStop(1, "rgba(8,11,20,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, py, r * 1.6, 0, Math.PI * 2);
    ctx.fill();

    // Wireframe latitudes/longitudes
    ctx.strokeStyle = `rgba(143, 183, 255, ${0.28 * planetVis})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, py, r, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.ellipse(cx, py, r, r * (0.2 + Math.abs(i) * 0.18), 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  // Stage B: Himalayan Peaks Silhouette & Sunrise Glow (p: 0.2 → 0.9)
  const mtnVis = clamp((p - 0.15) * 2.8, 0, 1) * clamp(1 - (p - 0.85) * 4, 0, 1);
  if (mtnVis > 0.02) {
    const sunGrad = ctx.createRadialGradient(cx, horizonY - 20, 10, cx, horizonY, w * 0.48);
    sunGrad.addColorStop(0, `rgba(229, 185, 92, ${0.22 * dawn * mtnVis})`);
    sunGrad.addColorStop(0.35, `rgba(54, 123, 255, ${0.26 * mtnVis})`);
    sunGrad.addColorStop(1, "rgba(8, 11, 20, 0)");
    ctx.fillStyle = sunGrad;
    ctx.fillRect(0, 0, w, h);

    // Three layered misty ridges
    const drawRidge = (offsetY, amp, color, rimColor) => {
      ctx.beginPath();
      ctx.moveTo(0, horizonY + 80);
      const steps = 16;
      for (let i = 0; i <= steps; i++) {
        const x = (i / steps) * w;
        const peak = Math.sin(i * 1.15 + offsetY) * amp + Math.cos(i * 2.2) * amp * 0.45;
        const centerLift = Math.exp(-Math.pow((x - cx) / (w * 0.28), 2)) * amp * 0.9;
        ctx.lineTo(x, horizonY - Math.abs(peak) - centerLift + offsetY * 18);
      }
      ctx.lineTo(w, horizonY + 80);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
      ctx.strokeStyle = rimColor;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    };

    ctx.globalAlpha = mtnVis;
    drawRidge(0, 86, "rgba(17, 26, 48, 0.9)", "rgba(143, 183, 255, 0.35)");
    drawRidge(1.6, 62, "rgba(12, 18, 34, 0.95)", "rgba(229, 185, 92, 0.24)");
    drawRidge(3.1, 38, "rgba(8, 11, 20, 1)", "rgba(139, 92, 246, 0.28)");
    ctx.globalAlpha = 1;

    // Mirror obsidian reflection lines
    const refGrad = ctx.createLinearGradient(0, horizonY, 0, h);
    refGrad.addColorStop(0, `rgba(54, 123, 255, ${0.14 * mtnVis})`);
    refGrad.addColorStop(1, "rgba(8, 11, 20, 1)");
    ctx.fillStyle = refGrad;
    ctx.fillRect(0, horizonY, w, h - horizonY);
  }

  // Stage C: Rotating Golden 4.0 GPA Medallion (p: 0.44 → 0.82)
  const medalIn = clamp((p - 0.44) * 5, 0, 1);
  const medalOut = clamp(1 - (p - 0.72) * 5, 0, 1);
  const medalVis = medalIn * medalOut;
  if (medalVis > 0.02) {
    const my = horizonY - 26 - Math.sin(medalIn * Math.PI * 0.5) * 44;
    const spin = Math.cos(t * 2.1 + p * 8);
    const mr = Math.min(w, h) * 0.11;

    const mg = ctx.createRadialGradient(cx, my, 4, cx, my, mr * 2.4);
    mg.addColorStop(0, `rgba(229, 185, 92, ${0.42 * medalVis})`);
    mg.addColorStop(1, "rgba(8, 11, 20, 0)");
    ctx.fillStyle = mg;
    ctx.beginPath();
    ctx.arc(cx, my, mr * 2.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(cx, my);
    ctx.globalAlpha = medalVis;
    ctx.strokeStyle = "#E5B95C";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.ellipse(0, 0, Math.max(8, Math.abs(spin) * mr), mr, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = "rgba(246, 223, 160, 0.55)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(0, 0, Math.max(5, Math.abs(spin) * mr * 0.76), mr * 0.76, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  // Stage D: Streaming Particles & Glowing Portal Transition (p: 0.72 → 1)
  const portalVis = clamp((p - 0.68) * 3.2, 0, 1);
  if (portalVis > 0.02) {
    const pr = Math.min(w, h) * (0.12 + portalVis * 0.28);
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(cx, h * 0.5, pr + i * 24, 0, Math.PI * 2);
      ctx.strokeStyle = i % 2 === 0
        ? `rgba(54, 123, 255, ${(0.55 - i * 0.14) * portalVis})`
        : `rgba(139, 92, 246, ${(0.5 - i * 0.12) * portalVis})`;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }

  // Continuous stardust flow connecting every beat
  for (let i = 0; i < 42; i++) {
    const angle = i * 2.399 + t * 0.25 + p * 2.2;
    const dist = ((i * 37 + p * 680 + t * 40) % (Math.max(w, h) * 0.65));
    const px = cx + Math.cos(angle) * dist;
    const py = h * 0.5 + Math.sin(angle) * dist * 0.56;
    ctx.globalAlpha = 0.25 + 0.4 * (1 - dist / (Math.max(w, h) * 0.65));
    ctx.fillStyle = i % 3 === 0 ? "#8B5CF6" : "#6CA2FF";
    ctx.beginPath();
    ctx.arc(px, py, (i % 3) * 0.7 + 0.9, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

/* --- Scene 02: THE BUILDER (Portal Exit → Holographic Neural/Code Panes) --- */
function drawSceneBuilder(ctx, w, h, p, t) {
  ctx.clearRect(0, 0, w, h);
  const bg = ctx.createRadialGradient(w * 0.5, h * 0.48, 20, w * 0.5, h * 0.5, Math.max(w, h) * 0.75);
  bg.addColorStop(0, "rgba(22, 34, 68, 0.7)");
  bg.addColorStop(1, "#080B14");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const cx = w * 0.5;
  const cy = h * 0.5;

  // Perspective floor grid lines
  ctx.strokeStyle = "rgba(54, 123, 255, 0.14)";
  ctx.lineWidth = 1;
  const floorY = h * 0.62;
  for (let i = -8; i <= 8; i++) {
    ctx.beginPath();
    ctx.moveTo(cx + i * 26, floorY);
    ctx.lineTo(cx + i * 165, h);
    ctx.stroke();
  }
  for (let j = 0; j < 6; j++) {
    const prog = ((j / 6) + p * 0.9) % 1;
    const y = floorY + Math.pow(prog, 1.8) * (h - floorY);
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Floating translucent holographic interface panes
  const panes = [
    { x: -0.3, y: -0.1, pw: 210, ph: 120, color: "rgba(54,123,255,0.45)", type: "code" },
    { x: 0.3, y: -0.12, pw: 220, ph: 126, color: "rgba(139,92,246,0.48)", type: "wave" },
    { x: 0, y: 0.18, pw: 260, ph: 95, color: "rgba(232,237,247,0.28)", type: "net" }
  ];

  panes.forEach((pane, idx) => {
    const spread = 0.72 + p * 0.45;
    const px = cx + pane.x * w * spread + Math.sin(t + idx) * 10;
    const py = cy + pane.y * h + Math.cos(t * 0.8 + idx) * 8;
    const sc = isMobileViewport() ? 0.62 : 1;
    const pw = pane.pw * sc;
    const ph = pane.ph * sc;

    ctx.save();
    ctx.translate(px - pw / 2, py - ph / 2);
    ctx.fillStyle = "rgba(17, 24, 39, 0.48)";
    ctx.strokeStyle = pane.color;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(0, 0, pw, ph, 12) : ctx.rect(0, 0, pw, ph);
    ctx.fill();
    ctx.stroke();

    if (pane.type === "code") {
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = i % 2 === 0 ? "rgba(143,183,255,0.65)" : "rgba(139,92,246,0.5)";
        ctx.fillRect(16, 22 + i * 20, pw * (0.35 + ((i * 19 + p * 100) % 35) / 100), 6);
      }
    } else if (pane.type === "wave") {
      ctx.strokeStyle = "#8FB7FF";
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let x = 14; x < pw - 14; x += 4) {
        const y = ph / 2 + Math.sin(x * 0.08 + t * 3 + p * 10) * (ph * 0.24);
        if (x === 14) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    } else {
      const pts = [];
      for (let i = 0; i < 6; i++) {
        pts.push({
          x: 24 + (i / 5) * (pw - 48),
          y: ph / 2 + Math.sin(i * 1.4 + t * 1.5 + p * 6) * (ph * 0.25)
        });
      }
      ctx.strokeStyle = "rgba(139, 92, 246, 0.65)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      pts.forEach((pt, i) => (i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
      ctx.stroke();
      pts.forEach((pt) => {
        ctx.fillStyle = "#E8EDF7";
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 3.2, 0, Math.PI * 2);
        ctx.fill();
      });
    }
    ctx.restore();
  });

  // Central neural pulse nodes
  const nodes = 18;
  const coords = Array.from({ length: nodes }, (_, i) => {
    const a = (i / nodes) * Math.PI * 2 + t * 0.22 + p * 2;
    const rad = Math.min(w, h) * (0.14 + (i % 3) * 0.085);
    return { x: cx + Math.cos(a) * rad, y: cy + Math.sin(a) * rad * 0.65 };
  });

  ctx.strokeStyle = "rgba(54, 123, 255, 0.22)";
  ctx.lineWidth = 1;
  for (let i = 0; i < coords.length; i++) {
    const a = coords[i];
    const b = coords[(i + 3) % coords.length];
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
    ctx.fillStyle = i % 2 === 0 ? "#367BFF" : "#8B5CF6";
    ctx.beginPath();
    ctx.arc(a.x, a.y, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
}

/* --- Scene 03: THE HORIZON (Obsidian Gallery Monoliths → Infinite Starlit Sky) --- */
function drawSceneHorizon(ctx, w, h, p, t) {
  ctx.clearRect(0, 0, w, h);
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, "#080B14");
  bg.addColorStop(0.55, `rgba(24, 34, 72, ${0.45 + p * 0.35})`);
  bg.addColorStop(1, "#080B14");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const cx = w * 0.5;
  const vpY = h * (0.56 - p * 0.08);

  // Horizon sunrise-violet arc
  const glow = ctx.createRadialGradient(cx, vpY, 10, cx, vpY, w * (0.38 + p * 0.25));
  glow.addColorStop(0, `rgba(143, 183, 255, ${0.32 + p * 0.22})`);
  glow.addColorStop(0.42, `rgba(139, 92, 246, ${0.22 + p * 0.1})`);
  glow.addColorStop(1, "rgba(8, 11, 20, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Perspective glass monolith corridors sweeping past as user scrolls
  const count = 6;
  for (let i = 0; i < count; i++) {
    const depth = ((i / count) + p * 1.15) % 1;
    const scale = 0.14 + Math.pow(depth, 1.9) * 1.25;
    const offsetX = w * 0.42 * scale;
    const mh = h * 0.52 * scale;
    const mw = 28 * scale;
    const alpha = Math.sin(depth * Math.PI) * 0.72;

    [-1, 1].forEach((side) => {
      const mx = cx + side * offsetX;
      ctx.fillStyle = side < 0
        ? `rgba(54, 123, 255, ${0.14 * alpha})`
        : `rgba(139, 92, 246, ${0.14 * alpha})`;
      ctx.strokeStyle = side < 0
        ? `rgba(143, 183, 255, ${0.48 * alpha})`
        : `rgba(196, 181, 253, ${0.48 * alpha})`;
      ctx.lineWidth = Math.max(0.8, 1.6 * scale);
      ctx.fillRect(mx - mw / 2, vpY - mh * 0.65, mw, mh);
      ctx.strokeRect(mx - mw / 2, vpY - mh * 0.65, mw, mh);
    });
  }

  // Rising stardust particles (optimism & open sky)
  for (let i = 0; i < 48; i++) {
    const x = ((i * 73.1 + Math.sin(t + i) * 24) % w + w) % w;
    const y = ((h - ((i * 41 + t * 55 + p * 520) % h)) % h + h) % h;
    ctx.globalAlpha = 0.25 + (1 - y / h) * 0.55;
    ctx.fillStyle = i % 3 === 0 ? "#E8EDF7" : i % 2 === 0 ? "#367BFF" : "#8B5CF6";
    ctx.beginPath();
    ctx.arc(x, y, (i % 3) * 0.6 + 0.9, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

/* ==========================================================================
   07. Interactive 3D Rotating Cartoon Utsav → Zoom Into Mac Skills OS
   ========================================================================== */

const SKILL_MONOS = {
  python: "PY",
  cpp: "C++",
  ml: "ML",
  numpy: "NP",
  pandas: "PD",
  sklearn: "SK",
  html: "HTML",
  css: "CSS",
  js: "JS",
  node: "ND",
  express: "EX",
  git: "GIT"
};

const CAT_META = {
  all: { label: "All Technologies", path: "~/utsav-mac/skills/all" },
  programming: { label: "Programming", path: "~/utsav-mac/skills/programming" },
  ai: { label: "AI & Data Science", path: "~/utsav-mac/skills/ai-data" },
  dev: { label: "Web & Tools", path: "~/utsav-mac/skills/web-tools" }
};

function triggerHaptic(ms = 8) {
  if (
    typeof navigator !== "undefined" &&
    typeof navigator.vibrate === "function" &&
    (!navigator.userActivation || navigator.userActivation.hasBeenActive)
  ) {
    try { navigator.vibrate(ms); } catch {}
  }
}

function initMacSkillsShowcase() {
  const shell = document.getElementById("skillsStageShell");
  const card = document.getElementById("cartoonMacCard");
  const zoomBtn = document.getElementById("btnZoomIntoMac");
  const replayBtn = document.getElementById("btnReplayMac");
  const statusEl = document.getElementById("cartoonStatus");
  const screen = document.getElementById("laptopScreen");
  const launcher = document.getElementById("osLauncher");
  const drawer = document.getElementById("osDrawer");
  const osPath = document.getElementById("osPath");
  const backBtn = document.getElementById("osBackBtn");
  const grid = document.getElementById("osSkillsGrid");
  const termText = document.getElementById("osTermText");

  if (!shell || !screen || !grid) return;

  let spinStarted = false;
  let zoomDone = false;
  let zoomTimer = null;

  const setPhase = (phase) => {
    shell.dataset.phase = phase;
    // Keep GSAP ScrollTrigger positions synced after layout height shifts
    setTimeout(() => {
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    }, 120);
  };

  const openMacScreen = () => {
    if (zoomDone || shell.dataset.phase === "laptop") return;
    zoomDone = true;
    clearTimeout(zoomTimer);
    triggerHaptic(12);
    if (statusEl) statusEl.textContent = "ZOOMING INTO MAC SCREEN...";
    setPhase("zooming");
    setTimeout(() => {
      setPhase("laptop");
      showLauncher();
    }, prefersReducedMotion ? 0 : 420);
  };

  const replay3DSpin = () => {
    triggerHaptic(10);
    zoomDone = false;
    clearTimeout(zoomTimer);
    setPhase("intro");
    if (card) {
      card.classList.remove("is-spinning");
      void card.offsetWidth; // Reflow to restart animation cleanly
      card.classList.add("is-spinning");
    }
    if (statusEl) {
      statusEl.innerHTML = `<span class="pulse-dot-sm"></span> 360° PREVIEW · TAP ANYTIME TO OPEN`;
    }
  };

  const showLauncher = () => {
    screen.dataset.view = "home";
    launcher?.classList.add("is-active");
    launcher?.setAttribute("aria-hidden", "false");
    drawer?.classList.remove("is-active");
    drawer?.setAttribute("aria-hidden", "true");
    if (osPath) osPath.textContent = "~/utsav-mac/skills";
    if (termText) termText.textContent = "Ready. Click any of the four categories above to explore my stack.";
    document.querySelectorAll(".os-cat-tile").forEach((t) => t.setAttribute("aria-selected", "false"));
  };

  const openCategory = (cat) => {
    triggerHaptic(8);
    const meta = CAT_META[cat] || CAT_META.all;
    screen.dataset.view = "drawer";
    launcher?.classList.remove("is-active");
    launcher?.setAttribute("aria-hidden", "true");
    drawer?.classList.add("is-active");
    drawer?.setAttribute("aria-hidden", "false");
    if (osPath) osPath.textContent = meta.path;

    // Update active state on tabs inside drawer
    document.querySelectorAll(".os-tab").forEach((t) => {
      const active = t.dataset.openCat === cat;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });

    // Map UI filter to SKILLS_DATA cat string
    const catMatch = (info) => {
      if (cat === "all") return true;
      if (cat === "programming") return info.cat === "Programming";
      if (cat === "ai") return info.cat === "AI & Data Science";
      if (cat === "dev") return info.cat === "Web & Tools";
      return true;
    };

    const entries = Object.entries(SKILLS_DATA).filter(([, info]) => catMatch(info));
    grid.innerHTML = entries
      .map(
        ([key, info], idx) => `
        <button
          type="button"
          class="os-skill-card"
          data-skill="${key}"
          data-cat="${info.cat === "AI & Data Science" ? "ai" : info.cat === "Web & Tools" ? "dev" : "programming"}"
          style="animation-delay:${(idx * 38).toFixed(0)}ms"
        >
          <span class="skill-monogram">${SKILL_MONOS[key] || "•"}</span>
          <span class="skill-card-info">
            <strong>${info.label}</strong>
            <span>${info.cat}</span>
          </span>
        </button>`
      )
      .join("");

    if (termText) {
      termText.textContent = `Loaded ${entries.length} tools in ${meta.label}. Tap any item for context.`;
    }

    grid.querySelectorAll(".os-skill-card").forEach((btn) => {
      const inspect = () => {
        triggerHaptic(5);
        const info = SKILLS_DATA[btn.dataset.skill];
        if (!info) return;
        grid.querySelectorAll(".os-skill-card").forEach((c) => c.classList.toggle("is-selected", c === btn));
        if (termText) termText.textContent = `${info.label} — ${info.note}`;
      };
      btn.addEventListener("click", inspect);
      btn.addEventListener("mouseenter", inspect);
    });
  };

  // Start ONE smooth 360° revolution when user scrolls to Skills, then zoom in automatically
  if (prefersReducedMotion) {
    zoomDone = true;
    setPhase("laptop");
    showLauncher();
  } else if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      (entries, obs) => {
        if (entries[0]?.isIntersecting && !spinStarted) {
          spinStarted = true;
          card?.classList.add("is-spinning");
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    ).observe(shell);
  } else {
    card?.classList.add("is-spinning");
  }

  // After ONE full 360° revolution, pause briefly then smoothly zoom into Mac screen
  card?.addEventListener("animationend", (e) => {
    if (e.animationName === "macOneRevolution" && !zoomDone) {
      zoomTimer = setTimeout(openMacScreen, 450);
    }
  });

  // Allow clicking the cartoon Mac anytime during OR after spin!
  card?.addEventListener("click", openMacScreen);
  zoomBtn?.addEventListener("click", openMacScreen);
  replayBtn?.addEventListener("click", replay3DSpin);
  backBtn?.addEventListener("click", () => {
    triggerHaptic(6);
    showLauncher();
  });

  document.querySelectorAll("[data-open-cat]").forEach((btn) => {
    btn.addEventListener("click", () => openCategory(btn.dataset.openCat));
  });
}

/* ==========================================================================
   08. Modals (Project Architecture Details & Certificate Upload Slots)
   ========================================================================== */

function initModals() {
  const backdrop = document.getElementById("modalBackdrop");
  const closeBtn = document.getElementById("modalClose");
  const eyebrow = document.getElementById("modalEyebrow");
  const title = document.getElementById("modalTitle");
  const content = document.getElementById("modalContent");
  if (!backdrop) return;

  let lastFocus = null;

  const openModal = ({ ey, ti, html }) => {
    lastFocus = document.activeElement;
    eyebrow.textContent = ey;
    title.textContent = ti;
    content.innerHTML = html;
    backdrop.classList.add("is-open");
    backdrop.setAttribute("aria-hidden", "false");
    closeBtn.focus();
  };

  const closeModal = () => {
    backdrop.classList.remove("is-open");
    backdrop.setAttribute("aria-hidden", "true");
    lastFocus?.focus?.();
  };

  closeBtn.addEventListener("click", closeModal);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && backdrop.classList.contains("is-open")) closeModal();
  });

  // Project Architecture Details
  document.querySelectorAll(".js-open-project").forEach((btn) => {
    btn.addEventListener("click", () => {
      const data = PROJECTS_DATA[btn.dataset.project];
      if (!data) return;
      openModal({
        ey: data.eyebrow,
        ti: data.title,
        html: `
          <p>${data.summary}</p>
          <ul>${data.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
          <div style="margin-top:0.6rem;">
            <a href="${data.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">${data.repoLabel}</a>
          </div>
        `
      });
    });
  });

  // Certificate Upload Slot Modals
  document.querySelectorAll(".js-open-cert").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const key = btn.dataset.certKey;
      const imgPath = SITE_CONFIG.certificates[key];
      let hasImage = false;
      if (imgPath && location.protocol !== "file:") {
        try {
          const r = await fetch(imgPath, { method: "HEAD" });
          hasImage = r.ok;
        } catch {
          hasImage = false;
        }
      }
      const html = hasImage
        ? `<img src="${imgPath}" alt="${btn.dataset.certTitle}" class="cert-img-preview" />`
        : `
          <div class="cert-placeholder-box">
            <span class="mono-label text-blue">UPLOAD SLOT READY</span>
            <p>${btn.dataset.certNote}</p>
          </div>
        `;
      openModal({
        ey: "RECOGNITION & PROOF",
        ti: btn.dataset.certTitle,
        html
      });
    });
  });
}

/* ==========================================================================
   09. Ultra-Snappy GPU Cursor, Tactile Haptic Ripples & Lightweight Spotlights
   ========================================================================== */

function initPointerEffects() {
  // Tactile haptic ripple on interactive controls (mobile + desktop)
  document.addEventListener(
    "pointerdown",
    (e) => {
      const target = e.target.closest(
        ".btn, .os-cat-tile, .os-tab, .os-skill-card, .chapter-pill, .topic-chip, .social-pill"
      );
      if (!target) return;
      triggerHaptic(7);
      const r = target.getBoundingClientRect();
      const size = Math.max(r.width, r.height) * 0.7;
      const ripple = document.createElement("span");
      ripple.className = "haptic-ripple";
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - r.left - size / 2}px`;
      ripple.style.top = `${e.clientY - r.top - size / 2}px`;
      target.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
    },
    { passive: true }
  );

  // Throttled radial spotlight on cards (zero layout thrash)
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    let raf = 0;
    card.addEventListener(
      "pointermove",
      (e) => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          const r = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${e.clientX - r.left}px`);
          card.style.setProperty("--my", `${e.clientY - r.top}px`);
          raf = 0;
        });
      },
      { passive: true }
    );
  });

  if (!isFinePointer || prefersReducedMotion) return;

  // Ultra-snappy GPU cursor: dot tracks 1:1 instantly; ring auto-idles when mouse stops
  const dot = document.querySelector(".cursor-dot");
  const ring = document.querySelector(".cursor-ring");
  const label = ring?.querySelector(".cursor-label");
  if (dot && ring) {
    document.body.classList.add("has-custom-cursor");
    let mx = -100, my = -100, rx = -100, ry = -100;
    let rafId = 0;

    const tickRing = () => {
      rx = lerp(rx, mx, 0.36);
      ry = lerp(ry, my, 0.36);
      ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0) translate(-50%, -50%)`;
      if (Math.abs(mx - rx) > 0.25 || Math.abs(my - ry) > 0.25) {
        rafId = requestAnimationFrame(tickRing);
      } else {
        rafId = 0;
      }
    };

    window.addEventListener(
      "pointermove",
      (e) => {
        mx = e.clientX;
        my = e.clientY;
        dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
        if (!rafId) rafId = requestAnimationFrame(tickRing);
      },
      { passive: true }
    );

    window.addEventListener("pointerdown", () => ring.classList.add("is-pressed"), { passive: true });
    window.addEventListener("pointerup", () => ring.classList.remove("is-pressed"), { passive: true });

    // Event delegation so dynamically created Mac skill cards also update cursor!
    document.addEventListener(
      "pointerover",
      (e) => {
        const el = e.target.closest("[data-cursor]");
        if (el) {
          if (label) label.textContent = el.dataset.cursor;
          ring.classList.add("is-labeled");
        }
      },
      { passive: true }
    );
    document.addEventListener(
      "pointerout",
      (e) => {
        const el = e.target.closest("[data-cursor]");
        if (el && !el.contains(e.relatedTarget)) {
          ring.classList.remove("is-labeled");
        }
      },
      { passive: true }
    );
  }

  // Crisp subtle magnetic pull on primary buttons
  document.querySelectorAll("[data-magnetic]").forEach((el) => {
    el.addEventListener(
      "pointermove",
      (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.16;
        const y = (e.clientY - r.top - r.height / 2) * 0.16;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      },
      { passive: true }
    );
    el.addEventListener("pointerleave", () => {
      el.style.transform = "";
    });
  });

  // Gentle GPU 3D tilt on cards (throttled via rAF)
  document.querySelectorAll(".tilt-card").forEach((card) => {
    let raf = 0;
    card.addEventListener(
      "pointermove",
      (e) => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform = `perspective(900px) rotateX(${(-py * 4.2).toFixed(2)}deg) rotateY(${(px * 4.2).toFixed(2)}deg)`;
          raf = 0;
        });
      },
      { passive: true }
    );
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

/* ==========================================================================
   10. Contact Form, Local Latest Message Inbox & Mobile Menu
   ========================================================================== */

const MSG_STORAGE_KEY = "utsav_portfolio_messages_v1";

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getSavedMessages() {
  try {
    const raw = localStorage.getItem(MSG_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveMessageLocally(entry) {
  try {
    const list = getSavedMessages();
    list.unshift(entry);
    localStorage.setItem(MSG_STORAGE_KEY, JSON.stringify(list.slice(0, 25)));
  } catch {
    // Storage full or unavailable
  }
}

function updateMsgBadge() {
  const badge = document.getElementById("msgCountBadge");
  if (!badge) return;
  const count = getSavedMessages().length;
  badge.textContent = String(count);
  badge.classList.toggle("has-msgs", count > 0);
}

function openMessagesModal() {
  const backdrop = document.getElementById("modalBackdrop");
  const eyebrow = document.getElementById("modalEyebrow");
  const title = document.getElementById("modalTitle");
  const content = document.getElementById("modalContent");
  const closeBtn = document.getElementById("modalClose");
  if (!backdrop || !eyebrow || !title || !content) return;

  const list = getSavedMessages();
  eyebrow.textContent = "LATEST MESSAGES · BROWSER INBOX";
  title.textContent = list.length ? `Latest Message (${list.length} saved)` : "No Messages Yet";

  if (!list.length) {
    content.innerHTML = `
      <div class="cert-placeholder-box">
        <span class="mono-label text-blue">INBOX EMPTY</span>
        <p>Submit the contact form to save and preview messages right here on this device.</p>
      </div>
      <p class="msg-storage-note">
        Real cross-device messages also launch your email app to <strong>${escapeHtml(SITE_CONFIG.email)}</strong>.
        Connect a Formspree or Web3Forms URL inside <code>SITE_CONFIG.formEndpoint</code> to collect visitor messages online from any device.
      </p>`;
  } else {
    const latest = list[0];
    const older = list.slice(1, 5);
    content.innerHTML = `
      <article class="saved-msg-card is-latest">
        <div class="saved-msg-head">
          <span class="mono-label text-blue">LATEST · ${escapeHtml(latest.topic)}</span>
          <span class="mono-label">${escapeHtml(latest.time)}</span>
        </div>
        <strong>${escapeHtml(latest.name)}</strong>
        <a href="mailto:${encodeURIComponent(latest.email)}" class="saved-msg-email">${escapeHtml(latest.email)}</a>
        <p>${escapeHtml(latest.message)}</p>
      </article>
      ${
        older.length
          ? `<div class="saved-msg-history">
              <span class="mono-label">PREVIOUS (${older.length})</span>
              ${older
                .map(
                  (m) => `
                  <article class="saved-msg-card">
                    <div class="saved-msg-head">
                      <span class="mono-label">${escapeHtml(m.topic)}</span>
                      <span class="mono-label">${escapeHtml(m.time)}</span>
                    </div>
                    <strong>${escapeHtml(m.name)}</strong>
                    <p>${escapeHtml(m.message)}</p>
                  </article>`
                )
                .join("")}
            </div>`
          : ""
      }
      <div class="saved-msg-actions">
        <p class="msg-storage-note">Saved locally in this browser. For online cross-device delivery, plug in <code>SITE_CONFIG.formEndpoint</code>.</p>
        <button type="button" class="btn btn-sm btn-glass" id="btnClearSavedMsgs">Clear Saved Messages</button>
      </div>`;

    document.getElementById("btnClearSavedMsgs")?.addEventListener("click", () => {
      try { localStorage.removeItem(MSG_STORAGE_KEY); } catch {}
      updateMsgBadge();
      openMessagesModal();
      showToast("Saved messages cleared.");
    });
  }

  backdrop.classList.add("is-open");
  backdrop.setAttribute("aria-hidden", "false");
  closeBtn?.focus();
}

const VAULT_LOCK_KEY = "utsav_vault_attempts_v1";
const MAX_PASS_ATTEMPTS = 5;
const LOCKOUT_MS = 30000;

function hexToBytes(hex) {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < hex.length; i += 2) {
    bytes[i / 2] = parseInt(hex.slice(i, i + 2), 16);
  }
  return bytes;
}

function constantTimeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

async function verifyPasscodeHash(plainInput) {
  const auth = SITE_CONFIG.inboxAuth;
  if (!auth || !window.crypto?.subtle) return false;
  try {
    const enc = new TextEncoder();
    const keyMaterial = await window.crypto.subtle.importKey(
      "raw",
      enc.encode(plainInput),
      "PBKDF2",
      false,
      ["deriveBits"]
    );
    const bits = await window.crypto.subtle.deriveBits(
      {
        name: "PBKDF2",
        salt: hexToBytes(auth.saltHex),
        iterations: auth.iterations,
        hash: "SHA-256"
      },
      keyMaterial,
      256
    );
    return constantTimeEqual(new Uint8Array(bits), hexToBytes(auth.hashHex));
  } catch {
    return false;
  }
}

function getLockState() {
  try {
    const raw = sessionStorage.getItem(VAULT_LOCK_KEY);
    return raw ? JSON.parse(raw) : { count: 0, lockedUntil: 0 };
  } catch {
    return { count: 0, lockedUntil: 0 };
  }
}

function setLockState(state) {
  try {
    sessionStorage.setItem(VAULT_LOCK_KEY, JSON.stringify(state));
  } catch {}
}

function openPasscodeGate() {
  const backdrop = document.getElementById("modalBackdrop");
  const eyebrow = document.getElementById("modalEyebrow");
  const title = document.getElementById("modalTitle");
  const content = document.getElementById("modalContent");
  if (!backdrop || !eyebrow || !title || !content) return;

  eyebrow.textContent = "PRIVATE VAULT · PBKDF2-SHA256";
  title.textContent = "Verify Identity";
  content.innerHTML = `
    <p class="vault-sub">Enter your private passcode to unlock saved messages.</p>
    <form class="vault-form" id="vaultPassForm" autocomplete="off">
      <input
        type="password"
        id="vaultPassInput"
        class="vault-input"
        placeholder="Enter passcode"
        aria-label="Passcode"
        required
      />
      <button type="submit" class="btn btn-primary btn-full" id="vaultSubmitBtn" data-cursor="UNLOCK">
        <span>Unlock Vault</span>
        <span aria-hidden="true">→</span>
      </button>
      <p class="vault-error" id="vaultError" role="alert"></p>
    </form>
  `;

  backdrop.classList.add("is-open");
  backdrop.setAttribute("aria-hidden", "false");

  const input = document.getElementById("vaultPassInput");
  const errorEl = document.getElementById("vaultError");
  const form = document.getElementById("vaultPassForm");
  const submitBtn = document.getElementById("vaultSubmitBtn");

  const checkCooldown = () => {
    const st = getLockState();
    const waitMs = st.lockedUntil - Date.now();
    if (waitMs > 0) {
      if (submitBtn) submitBtn.disabled = true;
      if (errorEl) errorEl.textContent = `Too many attempts. Try again in ${Math.ceil(waitMs / 1000)}s.`;
      return true;
    }
    if (submitBtn) submitBtn.disabled = false;
    return false;
  };
  checkCooldown();

  setTimeout(() => input?.focus(), 60);

  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (checkCooldown()) return;

    const entered = (input?.value || "").trim();
    if (submitBtn) submitBtn.disabled = true;
    if (errorEl) errorEl.textContent = "Checking PBKDF2 hash...";

    const isValid = await verifyPasscodeHash(entered);

    if (!isValid) {
      const st = getLockState();
      const nextCount = (st.count || 0) + 1;
      triggerHaptic([18, 40, 18]);

      if (nextCount >= MAX_PASS_ATTEMPTS) {
        setLockState({ count: 0, lockedUntil: Date.now() + LOCKOUT_MS });
        if (errorEl) errorEl.textContent = "Too many attempts. Vault locked for 30s.";
      } else {
        setLockState({ count: nextCount, lockedUntil: 0 });
        if (submitBtn) submitBtn.disabled = false;
        if (errorEl) {
          errorEl.textContent = `Access denied — ${MAX_PASS_ATTEMPTS - nextCount} attempts remaining.`;
        }
      }

      input?.classList.remove("is-shake");
      void input?.offsetWidth;
      input?.classList.add("is-shake");
      input?.select();
      return;
    }

    // Reset failed counter & launch playful 2-second retina scan!
    setLockState({ count: 0, lockedUntil: 0 });
    triggerHaptic([10, 20, 12]);
    startRetinaScanAnimation();
  });
}

function startRetinaScanAnimation() {
  document.querySelector(".cursor-ring")?.classList.remove("is-labeled");
  const eyebrow = document.getElementById("modalEyebrow");
  const title = document.getElementById("modalTitle");
  const content = document.getElementById("modalContent");
  if (!eyebrow || !title || !content) return;

  if (prefersReducedMotion) {
    openMessagesModal();
    return;
  }

  eyebrow.textContent = "BIOMETRIC CHECK · PLAYFUL SCAN";
  title.textContent = "Scanning Your Retina...";
  content.innerHTML = `
    <div class="retina-stage" role="status" aria-live="polite">
      <div class="retina-ring-wrap" aria-hidden="true">
        <div class="retina-outer-ring"></div>
        <div class="retina-mid-ring"></div>
        <svg class="retina-eye-svg" viewBox="0 0 120 120" width="116" height="116" fill="none">
          <circle cx="60" cy="60" r="44" stroke="rgba(54,123,255,0.45)" stroke-width="1.5" stroke-dasharray="6 5"/>
          <circle cx="60" cy="60" r="28" stroke="#367BFF" stroke-width="2"/>
          <circle cx="60" cy="60" r="13" fill="rgba(139,92,246,0.28)" stroke="#C4B5FD" stroke-width="2"/>
          <circle cx="60" cy="60" r="5" fill="#E8EDF7"/>
          <path d="M60 12v14M60 94v14M12 60h14M94 60h14" stroke="#8FB7FF" stroke-width="1.5" stroke-linecap="round"/>
        </svg>
        <div class="retina-laser"></div>
      </div>
      <div class="retina-status-text">
        <span class="mono-label text-blue" id="retinaStatusLabel">ANALYZING IRIS PATTERN...</span>
        <div class="retina-progress-track">
          <div class="retina-progress-fill"></div>
        </div>
      </div>
    </div>
  `;

  const statusLabel = document.getElementById("retinaStatusLabel");
  setTimeout(() => {
    if (statusLabel) statusLabel.textContent = "MATCHING BIOMETRIC SIGNATURE...";
  }, 750);
  setTimeout(() => {
    triggerHaptic(14);
    if (statusLabel) {
      statusLabel.textContent = "VERIFIED ✓ — ACCESS GRANTED";
      statusLabel.style.color = "#34D399";
    }
    title.textContent = "Identity Verified";
  }, 1550);
  setTimeout(() => {
    openMessagesModal();
  }, 2000);
}

function initContactForm() {
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");
  const viewLatestBtn = document.getElementById("btnViewLatestMessage");
  const topics = document.querySelectorAll(".topic-chip");
  let selectedTopic = "AI / ML Collab";

  updateMsgBadge();

  viewLatestBtn?.addEventListener("click", () => {
    triggerHaptic(7);
    openPasscodeGate();
  });

  topics.forEach((chip) => {
    chip.addEventListener("click", () => {
      topics.forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      selectedTopic = chip.dataset.topic;
    });
  });

  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    if (!name || !email || !message) {
      feedback.textContent = "Please fill in your name, email, and message.";
      return;
    }

    const entry = {
      name,
      email,
      message,
      topic: selectedTopic,
      time: new Date().toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit"
      })
    };

    // Always store locally so "View Latest Message" works immediately
    saveMessageLocally(entry);
    updateMsgBadge();

    if (SITE_CONFIG.formEndpoint) {
      feedback.textContent = "Sending signal...";
      try {
        const res = await fetch(SITE_CONFIG.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email, message, topic: selectedTopic })
        });
        if (res.ok) {
          form.reset();
          feedback.textContent = "Signal delivered & saved in View Latest Message!";
          showToast("Message sent successfully!");
          return;
        }
      } catch {
        // Fallback below
      }
    }

    if (SITE_CONFIG.email) {
      const subject = encodeURIComponent(`[Portfolio · ${selectedTopic}] from ${name}`);
      const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
      window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
      form.reset();
      feedback.textContent = "Saved to View Latest Message & opening your email app!";
      showToast("Saved! Click View Latest Message anytime.");
    } else {
      feedback.textContent = "Saved to View Latest Message!";
      showToast("Message saved locally.");
      form.reset();
    }
  });
}

function initMobileMenu(scrollTo) {
  const toggle = document.getElementById("menuToggle");
  const menu = document.getElementById("mobileMenu");
  if (!toggle || !menu) return;

  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  };

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  menu.querySelectorAll("a[href^='#']").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      setOpen(false);
      scrollTo(link.getAttribute("href"));
    });
  });
}

/* ==========================================================================
   11. Lenis Smooth Scroll + GSAP ScrollTrigger Choreography
   ========================================================================== */

function initScrollAndAnimations() {
  let lenis = null;

  if (!prefersReducedMotion && window.Lenis) {
    lenis = new window.Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
  }

  const scrollTo = (selector) => {
    if (!selector || selector === "#") return;
    const target = document.querySelector(selector);
    if (!target) return;
    if (lenis) lenis.scrollTo(target, { offset: -40 });
    else target.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToPosition = (y, duration = 1.1) => {
    if (lenis) lenis.scrollTo(y, { duration });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  // Start Hero PC-Screen Portal Dive!
  initHeroPortalDive(scrollToPosition);

  // Wire smooth anchor links
  document.querySelectorAll("a[href^='#']").forEach((link) => {
    if (link.closest("#mobileMenu")) return;
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (href && href.length > 1) {
        e.preventDefault();
        scrollTo(href);
      }
    });
  });

  document.getElementById("backToTop")?.addEventListener("click", () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  });

  document.querySelectorAll("[data-chapter-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      scrollTo(`#${btn.dataset.chapterJump}`);
    });
  });

  // Initialize mobile menu using same scrollTo
  initMobileMenu(scrollTo);

  // Header & Progress bar listener
  const header = document.getElementById("siteHeader");
  const progressBar = document.getElementById("scrollProgressBar");
  const railDots = Array.from(document.querySelectorAll(".rail-dot"));
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  const updateScrollUI = () => {
    const y = window.scrollY;
    header?.classList.toggle("is-scrolled", y > 48);
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (progressBar) progressBar.style.width = `${clamp((y / max) * 100, 0, 100).toFixed(2)}%`;

    let current = "hero";
    railDots.forEach((dot) => {
      const sec = document.getElementById(dot.dataset.section);
      if (sec && sec.getBoundingClientRect().top <= window.innerHeight * 0.42) {
        current = dot.dataset.section;
      }
    });
    railDots.forEach((dot) => dot.classList.toggle("is-active", dot.dataset.section === current));
    navLinks.forEach((lnk) => lnk.classList.toggle("is-active", lnk.getAttribute("href") === `#${current}`));
  };
  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  // Split mission statement into kinetic words
  const missionEl = document.querySelector(".kinetic-words");
  let wordSpans = [];
  if (missionEl) {
    const words = missionEl.textContent.trim().split(/\s+/);
    missionEl.innerHTML = words.map((w) => `<span class="kinetic-word">${w}</span>`).join(" ");
    wordSpans = Array.from(missionEl.querySelectorAll(".kinetic-word"));
  }

  // Register GSAP ScrollTrigger choreography (with graceful fallback)
  const hasGsap = Boolean(window.gsap && window.ScrollTrigger);
  if (hasGsap) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    if (lenis) {
      lenis.on("scroll", window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => lenis.raf(time * 1000));
      window.gsap.ticker.lagSmoothing(0);
    }

    // Hero kinetic entrance handled smoothly by initHeroPortalDive()
    // (No conflicting static gsap.from on .hero-reveal-inner/.hero-reveal)

    // Scroll-scrubbed cinematic scenes
    initCinematicScenes((track, onUpdate) => {
      window.ScrollTrigger.create({
        trigger: track,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => onUpdate(self.progress)
      });
    });

    // Mission word-by-word illumination
    if (wordSpans.length && !prefersReducedMotion) {
      window.ScrollTrigger.create({
        trigger: ".mission",
        start: "top 72%",
        end: "center 40%",
        scrub: true,
        onUpdate: (self) => {
          const idx = self.progress * wordSpans.length;
          wordSpans.forEach((sp, i) => {
            sp.style.color = i <= idx ? "#E8EDF7" : "rgba(232, 237, 247, 0.2)";
          });
        }
      });
    } else {
      wordSpans.forEach((sp) => (sp.style.color = "#E8EDF7"));
    }

    // Energy spine timeline fill
    const spineFill = document.getElementById("spineFill");
    if (spineFill) {
      window.ScrollTrigger.create({
        trigger: ".timeline-wrapper",
        start: "top 68%",
        end: "bottom 55%",
        scrub: true,
        onUpdate: (self) => {
          spineFill.style.height = `${(self.progress * 100).toFixed(1)}%`;
        }
      });
    }

    // Active chapter pill sync
    const chapterPills = Array.from(document.querySelectorAll(".chapter-pill"));
    document.querySelectorAll(".timeline-item").forEach((item, idx) => {
      window.ScrollTrigger.create({
        trigger: item,
        start: "top 58%",
        end: "bottom 42%",
        onEnter: () => setActiveChapter(idx),
        onEnterBack: () => setActiveChapter(idx)
      });
    });

    const setActiveChapter = (idx) => {
      chapterPills.forEach((p, i) => p.classList.toggle("is-active", i === idx));
      document.querySelectorAll(".timeline-item").forEach((it, i) => it.classList.toggle("is-active", i === idx));
    };

    // Reveal-up elements via rock-solid IntersectionObserver (never gets stuck hidden or leaves gaps!)
    const revealEls = Array.from(document.querySelectorAll(".reveal-up"));
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    } else {
      const revObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revObs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.06, rootMargin: "60px 0px" }
      );
      revealEls.forEach((el) => revObs.observe(el));
    }

    // Verified stat counter animation
    document.querySelectorAll(".counter").forEach((counter) => {
      const target = parseFloat(counter.dataset.target || "0");
      const decimals = parseInt(counter.dataset.decimals || "0", 10);
      if (prefersReducedMotion) {
        counter.textContent = target.toFixed(decimals);
        return;
      }
      const obj = { val: 0 };
      window.ScrollTrigger.create({
        trigger: "#stats",
        start: "top 82%",
        once: true,
        onEnter: () => {
          window.gsap.to(obj, {
            val: target,
            duration: 1.35,
            ease: "power2.out",
            onUpdate: () => {
              counter.textContent = obj.val.toFixed(decimals);
            }
          });
        }
      });
    });
  } else {
    // Pure native fallback if CDN scripts fail to load
    document.querySelectorAll(".reveal-up").forEach((el) => el.classList.add("is-visible"));
    wordSpans.forEach((sp) => (sp.style.color = "#E8EDF7"));
    initCinematicScenes((track, onUpdate) => {
      window.addEventListener("scroll", () => {
        const rect = track.getBoundingClientRect();
        const total = Math.max(1, rect.height - window.innerHeight);
        onUpdate(clamp(-rect.top / total, 0, 1));
      }, { passive: true });
    });
  }
}

/* ==========================================================================
   12. Ambient Background Spacecraft Flybys (Periodic, Lightweight & Clean)
   ========================================================================== */

function initAmbientSpacecraft() {
  const layer = document.getElementById("spacecraftLayer");
  if (!layer || prefersReducedMotion) return;

  const CRAFT_SVGS = [
    // Sleek star-shuttle / interceptor
    `<svg width="46" height="20" viewBox="0 0 46 20" fill="none">
      <path d="M44 10 L14 3 L6 7 L11 10 L6 13 L14 17 L44 10 Z" fill="#C9D8F5" fill-opacity="0.9"/>
      <path d="M44 10 L26 6 L22 10 L26 14 L44 10 Z" fill="#367BFF"/>
      <circle cx="10" cy="10" r="2.2" fill="#E8EDF7" class="craft-beacon"/>
    </svg>`,
    // Orbital satellite with solar wings
    `<svg width="44" height="28" viewBox="0 0 44 28" fill="none">
      <rect x="2" y="9" width="13" height="10" rx="1.5" fill="rgba(54,123,255,0.55)" stroke="#8FB7FF" stroke-width="1"/>
      <rect x="29" y="9" width="13" height="10" rx="1.5" fill="rgba(139,92,246,0.55)" stroke="#C4B5FD" stroke-width="1"/>
      <rect x="17" y="6" width="10" height="16" rx="3" fill="#DDE6F8"/>
      <line x1="15" y1="14" x2="29" y2="14" stroke="#8FB7FF" stroke-width="1.3"/>
      <circle cx="22" cy="4" r="1.8" fill="#34D399" class="craft-beacon"/>
    </svg>`,
    // Deep-space probe capsule
    `<svg width="40" height="20" viewBox="0 0 40 20" fill="none">
      <path d="M37 10 C32 4 21 3 11 6 L6 10 L11 14 C21 17 32 16 37 10 Z" fill="#DCE6FA" fill-opacity="0.9"/>
      <circle cx="26" cy="10" r="3" fill="#080B14" stroke="#8B5CF6" stroke-width="1.5"/>
      <circle cx="10" cy="10" r="2" fill="#8FB7FF" class="craft-beacon"/>
    </svg>`
  ];

  const spawnCraft = () => {
    if (document.hidden) return;
    const isLtr = Math.random() > 0.42;
    const svg = CRAFT_SVGS[Math.floor(Math.random() * CRAFT_SVGS.length)];
    const el = document.createElement("div");
    el.className = `craft ${isLtr ? "is-ltr" : "is-rtl"}`;
    const topPct = 10 + Math.random() * 72;
    const durSec = 9 + Math.random() * 6;
    const scale = isMobileViewport() ? 0.65 + Math.random() * 0.25 : 0.78 + Math.random() * 0.48;
    const drift = (Math.random() - 0.5) * 140;
    const angle = Math.max(-10, Math.min(10, drift * 0.08));

    el.style.top = `${topPct.toFixed(1)}%`;
    el.style.setProperty("--fly-dur", `${durSec.toFixed(1)}s`);
    el.style.setProperty("--fly-scale", scale.toFixed(2));
    el.style.setProperty("--fly-drift", `${drift.toFixed(0)}px`);
    el.style.setProperty("--fly-angle", `${angle.toFixed(1)}deg`);
    el.innerHTML = `<span class="craft-trail"></span>${svg}`;

    el.addEventListener("animationend", () => el.remove(), { once: true });
    layer.appendChild(el);
  };

  // First gentle flyby shortly after landing, then periodically every 6.5–12.5 seconds
  setTimeout(spawnCraft, 2200);
  const scheduleNext = () => {
    const delay = 6500 + Math.random() * 6000;
    setTimeout(() => {
      spawnCraft();
      scheduleNext();
    }, delay);
  };
  scheduleNext();
}

/* ==========================================================================
   Boot Sequence
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  applySiteConfig();
  initIstClock();
  initAmbientStars();
  initHeroSphere();
  initMacSkillsShowcase();
  initModals();
  initPointerEffects();
  initContactForm();

  initPreloader(() => {
    initScrollAndAnimations();
  });
  initAmbientSpacecraft();

  // Playful DevTools Easter Egg for fellow engineers
  console.log(
    "%c✦ UTSAV JHA — AI, ML & FULL-STACK PORTFOLIO %c\nCurious by nature. Building by choice.\nDTU · GitHub: https://github.com/Utsav-Jha07",
    "background:#367BFF;color:#fff;font-weight:700;padding:4px 10px;border-radius:6px;",
    "color:#93B8FF;font-family:monospace;"
  );
});
