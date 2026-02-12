/* ═══════════════════════════════════════════════════════════
   ANANDA D — PORTFOLIO JAVASCRIPT
   Interactivity, animations, dynamic project rendering,
   lazy-loading images, and micro-interactions
   ═══════════════════════════════════════════════════════════ */

(() => {
  'use strict';

  /* ─────────────────────────────────────────
     PROJECT DATA — sourced from portfolio.md
     ───────────────────────────────────────── */
  const PROJECTS = [
    {
      id: 'equityedge',
      title: 'EquityEdge',
      subtitle: 'Learn to Read Companies, Not Tips',
      category: 'FinTech & Financial Education',
      categoryClass: 'fintech',
      description: 'A financial literacy and equity research platform aimed at helping users analyze companies using fundamental metrics instead of speculative tips.',
      tech: ['Web Platform', 'FinTech', 'Financial Literacy'],
      image: 'images/equityedge-hero.png',
      imageAlt: 'EquityEdge fintech platform showing interactive stock charts and financial dashboards',
      link: 'https://equityedge-hacksymmetric.vercel.app/',
      linkLabel: 'Live Demo',
      github: null
    },
    {
      id: 'metamedic',
      title: 'MetaMedic',
      subtitle: 'Your Virtual Doctor',
      category: 'AI for Healthcare',
      categoryClass: 'health',
      description: 'An AI-powered healthcare assistant built during a hackathon to improve access to medically relevant information using NLP-driven query formulation and retrieval-augmented techniques.',
      tech: ['AI', 'NLP', 'HealthTech'],
      image: 'images/metamedic-hero.png',
      imageAlt: 'MetaMedic AI healthcare interface showing holographic medical panels with diagnostic data',
      link: 'https://devfolio.co/projects/metamedic-16dd',
      linkLabel: 'View on Devfolio',
      github: null
    },
    {
      id: 'ise',
      title: 'Interactive Skills Enhancer (ISE)',
      subtitle: 'VR Learning Tool',
      category: 'XR (VR) & Assistive Education',
      categoryClass: 'vr',
      description: 'A virtual reality learning tool designed to help children with Autism Spectrum Disorder (ASD) and Intellectual Disabilities (ID) practice social and communication skills in a safe, immersive environment.',
      tech: ['Unity', 'C#', 'Firebase', 'TensorFlow'],
      image: 'images/ise-hero.png',
      imageAlt: 'VR learning environment with interactive avatars for social skill development',
      link: 'https://devfolio.co/projects/interactive-skills-enhancer-ise-a-virtual-reali-08b1',
      linkLabel: 'View on Devfolio',
      github: null
    },
    {
      id: 'green-gurukul',
      title: 'Green Gurukul',
      subtitle: 'Sustainability Action Program',
      category: 'Social Impact & Sustainability',
      categoryClass: 'social',
      description: 'A youth-driven sustainability initiative focused on waste management, climate awareness, and community-driven environmental action through structured challenges and campaigns.',
      tech: ['Sustainability', 'Social Impact'],
      image: 'images/green-gurukul-hero.png',
      imageAlt: 'Youth environmental action with futuristic impact tracking overlays',
      link: 'https://devfolio.co/projects/green-gurukul-eda0',
      linkLabel: 'View on Devfolio',
      github: null
    },
    {
      id: 'fifa-eda',
      title: 'FIFA World Cup EDA',
      subtitle: 'Exploratory Data Analysis',
      category: 'Data Science & EDA',
      categoryClass: 'analytics',
      description: 'An exploratory analysis of FIFA World Cup datasets to uncover trends in team performance, goal distributions, and historical patterns across tournaments. The project focuses on data cleaning, visualization, and insight generation from sports analytics datasets.',
      tech: ['Python', 'Pandas', 'Matplotlib', 'Seaborn'],
      image: 'images/fifa-eda-hero.png',
      imageAlt: 'Sports analytics dashboard with football match data heatmaps and performance charts',
      link: null,
      linkLabel: null,
      github: 'https://github.com/Bottleneck44/Fifa-World-cup-EDA'
    },
    {
      id: 'amazon-sales',
      title: 'Amazon Sales Analysis',
      subtitle: 'E-Commerce Business Intelligence',
      category: 'Data Science & EDA',
      categoryClass: 'data',
      description: 'An end-to-end analysis of e-commerce sales data to identify revenue trends, product performance, seasonality, and customer behavior. Interactive visualizations support business-style insights useful for pricing, inventory, and growth strategy decisions.',
      tech: ['Python', 'Pandas', 'Plotly'],
      image: 'images/amazon-sales-hero.png',
      imageAlt: 'E-commerce analytics dashboards with revenue graphs and trend lines on floating glass panels',
      link: null,
      linkLabel: null,
      github: 'https://github.com/Bottleneck44/Amazon-Sales-Analysis'
    },
    {
      id: 'algorithms',
      title: 'A December of Algorithms 2023',
      subtitle: 'Core DSA & Problem Solving',
      category: 'Algorithms & Problem Solving',
      categoryClass: 'dsa',
      description: 'An algorithm practice repository developed as part of the SVCE-ACM initiative, covering core data structures and algorithms to strengthen problem-solving and computational thinking skills.',
      tech: ['Python', 'C++', 'DSA'],
      image: 'images/algorithms-hero.png',
      imageAlt: 'Abstract flowing data structures and geometric patterns forming a structured network',
      link: null,
      linkLabel: null,
      github: 'https://github.com/Bottleneck44/A-December-Of-Algorithms-2023'
    },
    {
      id: 'data-analysis',
      title: 'Data Analysis Collection',
      subtitle: 'Multi-Dataset EDA Notebooks',
      category: 'Data Science & Analytics',
      categoryClass: 'data',
      description: 'A curated collection of exploratory data analysis notebooks covering multiple datasets and analytical approaches. Highlights workflows for data wrangling, visualization, and insight discovery.',
      tech: ['Python', 'Pandas', 'Jupyter'],
      image: 'images/data-analysis-hero.png',
      imageAlt: 'Analyst silhouette in front of large interactive data dashboards with analytical graphs',
      link: null,
      linkLabel: null,
      github: 'https://github.com/Bottleneck44/Data-Analysis'
    }
  ];


  /* ─────────────────────────────────────────
     LOADER
     ───────────────────────────────────────── */
  const loaderBar = document.getElementById('loaderBar');
  const loader = document.getElementById('loader');
  let progress = 0;

  const tick = () => {
    progress += Math.random() * 15 + 4;
    if (progress >= 100) { progress = 100; clearInterval(loadTimer); }
    loaderBar.style.width = progress + '%';
    if (progress >= 100) {
      setTimeout(() => {
        loader.classList.add('done');
        initPage();
      }, 500);
    }
  };
  const loadTimer = setInterval(tick, 90);


  /* ─────────────────────────────────────────
     PAGE INIT — orchestrates all modules
     ───────────────────────────────────────── */
  function initPage() {
    renderProjects();
    initCharSplit();
    initReveal();
    initCursor();
    initParticles();
    initNavHide();
    initHamburger();
    initActiveNav();       // highlight nav link for visible section
    initScrollCueFade();   // fade scroll indicator on scroll
    initSmoothScroll();
    initParallaxOrb();
    initParallaxGlow();
    initCountUp();
    initLazyImages();
  }


  /* ─────────────────────────────────────────
     DYNAMIC PROJECT RENDERING
     ───────────────────────────────────────── */
  function renderProjects() {
    const container = document.getElementById('projects-container');
    if (!container) return;

    // Define bento layout: index → layout class
    // Projects 0,2 are wide (span 2 cols), project 3 is tall (span 2 rows)
    const bentoMap = {
      0: 'bento-wide',   // EquityEdge — featured
      2: 'bento-wide',   // ISE — featured
      3: 'bento-tall',   // Green Gurukul — tall
    };

    const html = PROJECTS.map((p, i) => {
      const techTags = p.tech.map(t => `<span>${t}</span>`).join('');
      const bentoClass = bentoMap[i] || '';
      const indexStr = String(i + 1).padStart(2, '0');

      let links = '';
      if (p.link) {
        links += `<a href="${p.link}" target="_blank" rel="noopener noreferrer" class="btn btn-sm" aria-label="${p.linkLabel} for ${p.title}">
          ${p.linkLabel} <span class="arrow">→</span>
        </a>`;
      }
      if (p.github) {
        links += `<a href="${p.github}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-coral" aria-label="GitHub repository for ${p.title}">
          GitHub <span class="arrow">→</span>
        </a>`;
      }

      return `
        <article class="bento-item ${bentoClass} r r-d${Math.min(i % 3 + 1, 3)}" id="project-${p.id}">
          <span class="bento-index">${indexStr}</span>
          <div class="bento-img">
            <img src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
                 data-src="${p.image}"
                 alt="${p.imageAlt}"
                 loading="lazy"
                 width="600" height="400" />
            <div class="bento-img-overlay"></div>
          </div>
          <div class="bento-content">
            <span class="bento-category ${p.categoryClass}">${p.category}</span>
            <h3>${p.title}${p.subtitle ? ' — ' + p.subtitle : ''}</h3>
            <p class="bento-desc">${p.description}</p>
            <div class="bento-tech">${techTags}</div>
            <div class="bento-links">${links}</div>
          </div>
        </article>
      `;
    }).join('');

    container.innerHTML = html;
  }


  /* ─────────────────────────────────────────
     LAZY-LOADING IMAGES
     Uses IntersectionObserver for performance
     ───────────────────────────────────────── */
  function initLazyImages() {
    const lazyImgs = document.querySelectorAll('img[data-src]');
    if (!lazyImgs.length) return;

    const imgObs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const img = e.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        img.addEventListener('load', () => {
          img.style.opacity = '1';
        });
        imgObs.unobserve(img);
      });
    }, { rootMargin: '200px 0px', threshold: 0.01 });

    lazyImgs.forEach(img => {
      img.style.opacity = '0';
      img.style.transition = 'opacity .6s ease';
      imgObs.observe(img);
    });
  }


  /* ─────────────────────────────────────────
     CHARACTER SPLIT ANIMATION (Hero Name)
     ───────────────────────────────────────── */
  function initCharSplit() {
    const el = document.getElementById('heroName');
    if (!el) return;
    const text = el.textContent;
    el.innerHTML = '';

    text.split('').forEach((ch, i) => {
      const s = document.createElement('span');
      s.className = ch === ' ' ? 'char space' : 'char';
      s.textContent = ch === ' ' ? '' : ch;
      s.style.animationDelay = (0.9 + i * 0.065) + 's';
      el.appendChild(s);
    });

    setTimeout(() => {
      const label = document.getElementById('heroLabel');
      if (label) label.classList.add('in');
    }, 600);

    setTimeout(() => {
      const tagline = document.getElementById('heroTagline');
      if (tagline) tagline.classList.add('in');
    }, 1400);

    setTimeout(() => {
      const sub = document.getElementById('heroSub');
      if (sub) sub.classList.add('in');
    }, 2000);
  }


  /* ─────────────────────────────────────────
     SCROLL REVEAL (IntersectionObserver)
     ───────────────────────────────────────── */
  function initReveal() {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('v');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.07, rootMargin: '0px 0px -30px 0px' });

    document.querySelectorAll('.r').forEach(el => obs.observe(el));
  }


  /* ─────────────────────────────────────────
     CUSTOM CURSOR (Desktop only)
     ───────────────────────────────────────── */
  function initCursor() {
    if (window.innerWidth < 641 || 'ontouchstart' in window) return;

    const c = document.getElementById('cursor');
    const d = document.getElementById('cursorDot');
    if (!c || !d) return;

    let cx = 0, cy = 0, dx = 0, dy = 0;

    document.addEventListener('mousemove', e => { cx = e.clientX; cy = e.clientY; });
    document.addEventListener('mousedown', () => c.classList.add('click'));
    document.addEventListener('mouseup', () => c.classList.remove('click'));

    // Hover targets — including dynamically rendered project cards
    const hoverTargets = 'a, button, .exp-card, .bento-item, .leadership-card, .nav-logo-wrap, .value-tag, .domain-pill, .stat';
    document.addEventListener('mouseover', e => {
      if (e.target.closest(hoverTargets)) c.classList.add('hover');
    });
    document.addEventListener('mouseout', e => {
      if (e.target.closest(hoverTargets)) c.classList.remove('hover');
    });

    (function loop() {
      dx += (cx - dx) * 0.1;
      dy += (cy - dy) * 0.1;
      c.style.transform = `translate(${dx - c.offsetWidth / 2}px,${dy - c.offsetHeight / 2}px)`;
      d.style.transform = `translate(${cx - 2}px,${cy - 2}px)`;
      requestAnimationFrame(loop);
    })();
  }


  /* ─────────────────────────────────────────
     PARTICLE CANVAS BACKGROUND
     Optimized: skip line-drawing on mobile,
     only render when tab is visible.
     ───────────────────────────────────────── */
  function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H, particles = [];
    const isMobile = window.innerWidth < 641;
    const count = isMobile ? 20 : 50;          // fewer particles
    const drawLines = !isMobile;               // skip expensive O(n²) on mobile
    const lineRange = 130;

    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = document.body.scrollHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const colors = [
      'rgba(91,141,239,', 'rgba(160,124,255,',
      'rgba(61,255,162,', 'rgba(255,92,92,', 'rgba(255,190,68,'
    ];

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.1 + 0.3,
        vx: (Math.random() - 0.5) * 0.1,
        vy: (Math.random() - 0.5) * 0.1,
        a: Math.random() * 0.18 + 0.04,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }

    let paused = false;
    document.addEventListener('visibilitychange', () => {
      paused = document.hidden;  // stop drawing when tab hidden
    });

    (function draw() {
      if (paused) { requestAnimationFrame(draw); return; }
      ctx.clearRect(0, 0, W, H);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color + p.a + ')';
        ctx.fill();
      }

      if (drawLines) {
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const ddx = particles[i].x - particles[j].x;
            const ddy = particles[i].y - particles[j].y;
            const dist = ddx * ddx + ddy * ddy;  // skip sqrt for perf
            if (dist < lineRange * lineRange) {
              ctx.beginPath();
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.strokeStyle = `rgba(238,240,246,${0.02 * (1 - Math.sqrt(dist) / lineRange)})`;
              ctx.lineWidth = 0.35;
              ctx.stroke();
            }
          }
        }
      }
      requestAnimationFrame(draw);
    })();
  }


  /* ─────────────────────────────────────────
     NAV HIDE ON SCROLL
     ───────────────────────────────────────── */
  function initNavHide() {
    const nav = document.getElementById('mainNav');
    if (!nav) return;
    let lastY = 0;

    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      nav.classList.toggle('hidden', y > lastY && y > 120);
      nav.classList.toggle('scrolled', y > 40);
      lastY = y;
    }, { passive: true });
  }


  /* ─────────────────────────────────────────
     HAMBURGER TOGGLE (Mobile nav)
     ───────────────────────────────────────── */
  function initHamburger() {
    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');
    if (!toggle || !links) return;

    toggle.addEventListener('click', () => {
      const isOpen = toggle.classList.toggle('open');
      links.classList.toggle('open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close menu when a link is clicked
    links.querySelectorAll('.nav-link').forEach(a => {
      a.addEventListener('click', () => {
        toggle.classList.remove('open');
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }


  /* ─────────────────────────────────────────
     SMOOTH SCROLL FOR ANCHOR LINKS
     ───────────────────────────────────────── */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        e.preventDefault();
        const href = a.getAttribute('href');
        const t = document.querySelector(href);
        if (t) {
          t.scrollIntoView({ behavior: 'smooth', block: 'start' });
          t.setAttribute('tabindex', '-1');
          t.focus({ preventScroll: true });
        }
      });
    });
  }


  /* ─────────────────────────────────────────
     ACTIVE NAV — IntersectionObserver
     Highlights the nav link matching the
     currently visible section.
     ───────────────────────────────────────── */
  function initActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    if (!sections.length || !navLinks.length) return;

    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const id = e.target.id;
          navLinks.forEach(l => {
            const href = l.getAttribute('href');
            l.classList.toggle('active', href === '#' + id);
          });
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px', threshold: 0 });

    sections.forEach(s => obs.observe(s));
  }


  /* ─────────────────────────────────────────
     SCROLL CUE FADE
     Fades the hero scroll indicator after
     user starts scrolling, so it’s non-intrusive.
     ───────────────────────────────────────── */
  function initScrollCueFade() {
    const cue = document.getElementById('heroScroll');
    if (!cue) return;

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          cue.classList.toggle('faded', window.scrollY > 120);
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }


  /* ─────────────────────────────────────────
     PARALLAX ORB (Hero, desktop only)
     ───────────────────────────────────────── */
  function initParallaxOrb() {
    if (window.innerWidth < 641) return;
    const orb = document.getElementById('heroOrb');
    if (!orb) return;

    window.addEventListener('mousemove', e => {
      const x = (e.clientX / window.innerWidth - 0.5) * 22;
      const y = (e.clientY / window.innerHeight - 0.5) * 22;
      orb.style.transform = `translate(${x}px,${y}px)`;
    });
  }


  /* ─────────────────────────────────────────
     PARALLAX GLOW LAYERS (Hero, desktop only)
     ───────────────────────────────────────── */
  function initParallaxGlow() {
    if (window.innerWidth < 641) return;
    const glows = document.querySelectorAll('.hero-glow');
    if (!glows.length) return;

    window.addEventListener('mousemove', e => {
      const mx = (e.clientX / window.innerWidth - 0.5);
      const my = (e.clientY / window.innerHeight - 0.5);
      glows.forEach((g, i) => {
        const depth = (i + 1) * 8;
        g.style.transform = `translate(${mx * depth}px,${my * depth}px)`;
      });
    });
  }


  /* ─────────────────────────────────────────
     COUNT-UP STATS ANIMATION
     Eased timing for natural deceleration.
     ───────────────────────────────────────── */
  function initCountUp() {
    const DURATION = 1200; // ms, total animation time

    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const target = parseInt(el.dataset.count, 10);
        const start = performance.now();

        const step = (now) => {
          const t = Math.min((now - start) / DURATION, 1);
          // Ease-out cubic for natural deceleration
          const eased = 1 - Math.pow(1 - t, 3);
          const current = Math.round(eased * target);
          el.textContent = (current < 10 ? '0' : '') + current + (t >= 1 ? '+' : '');
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        obs.unobserve(el);
      });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat-num').forEach(el => obs.observe(el));
  }

})();
