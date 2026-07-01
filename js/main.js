/**
 * ============================================================
 *  CYBORG LANDING PAGE — main.js
 *  Vanilla JavaScript · No frameworks · Production-quality
 * ============================================================
 *
 *  Features implemented (in order):
 *   1. Document-ready wrapper
 *   2. Custom cursor
 *   3. Particle system (canvas)
 *   4. Navbar scroll class
 *   5. Active nav-link on scroll
 *   6. Smooth scroll
 *   7. Mobile menu toggle
 *   8. Fade-up on scroll (Intersection Observer)
 *   9. Typing animation
 *  10. Tilt-card 3D hover
 *  11. Magnetic button effect
 *  12. Animated counters
 *  13. Dashboard animations (progress bars, metrics, gauges)
 *  14. Activity-log live feed
 *  15. Timeline progress bar
 *  16. Parallax effects
 *  17. Reduced-motion handling
 *  18. Performance utilities (debounce, passive listeners, rAF)
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* ==========================================================
   *  0. UTILITY HELPERS
   * ========================================================== */

  /**
   * Debounce — delays invoking `fn` until after `wait` ms have
   * elapsed since the last invocation.
   */
  function debounce(fn, wait = 100) {
    let timer;
    return function (...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), wait);
    };
  }

  /**
   * Ease-out quad — decelerating curve used for counter animations.
   * t is progress [0 … 1], returns eased value [0 … 1].
   */
  function easeOutQuad(t) {
    return t * (2 - t);
  }

  /** Media-query flag: user prefers reduced motion */
  const prefersReducedMotion =
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /** Media-query flag: device supports hover (non-touch) */
  const hasHover = window.matchMedia('(hover: hover)').matches;

  /* ==========================================================
   *  1. (wrapper is the DOMContentLoaded listener above)
   * ==========================================================
   *  2. CUSTOM CURSOR
   * ========================================================== */

  const cursorGlow = document.getElementById('cursor-glow');
  const cursorDot = document.getElementById('cursor-dot');

  if (cursorGlow && cursorDot && hasHover) {
    // Smoothed position for the glow (400 × 400 px div)
    let glowX = 0;
    let glowY = 0;
    // Actual mouse position
    let mouseX = 0;
    let mouseY = 0;
    // rAF id so we can cancel if needed
    let cursorRafId = null;

    /** Lerp the glow toward the real mouse each frame */
    function updateCursorGlow() {
      // Linear interpolation factor — higher = snappier
      const ease = 0.12;
      glowX += (mouseX - glowX) * ease;
      glowY += (mouseY - glowY) * ease;

      cursorGlow.style.transform =
        `translate(${glowX - 200}px, ${glowY - 200}px)`;

      cursorRafId = requestAnimationFrame(updateCursorGlow);
    }

    // Kick off the rAF loop once
    cursorRafId = requestAnimationFrame(updateCursorGlow);

    document.addEventListener(
      'mousemove',
      (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        // Dot follows mouse exactly (no lerp)
        cursorDot.style.transform =
          `translate(${mouseX - 4}px, ${mouseY - 4}px)`;
      },
      { passive: true }
    );

    // Hide cursors when mouse leaves the viewport
    document.addEventListener('mouseleave', () => {
      cursorGlow.style.opacity = '0';
      cursorDot.style.opacity = '0';
    });

    document.addEventListener('mouseenter', () => {
      cursorGlow.style.opacity = '1';
      cursorDot.style.opacity = '1';
    });

    // Scale dot up on interactive elements
    const interactiveSelector = 'a, button, .magnetic-btn';

    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(interactiveSelector)) {
        cursorDot.classList.add('cursor-hover');
      }
    });

    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(interactiveSelector)) {
        cursorDot.classList.remove('cursor-hover');
      }
    });
  }

  /* ==========================================================
   *  3. PARTICLE SYSTEM (Canvas)
   * ========================================================== */

  const particleCanvas = document.getElementById('particle-canvas');

  if (particleCanvas) {
    const ctx = particleCanvas.getContext('2d');

    // Palette used for particles
    const PARTICLE_COLORS = ['#00E5FF', '#6A5CFF', '#A100FF'];
    const PARTICLE_COUNT = 80;
    const CONNECTION_DISTANCE = 150;
    let particles = [];
    let particleAnimId = null;

    /** Resize canvas to fill the window */
    function resizeCanvas() {
      particleCanvas.width = window.innerWidth;
      particleCanvas.height = window.innerHeight;
    }

    /** Create a single particle with randomised properties */
    function createParticle() {
      return {
        x: Math.random() * particleCanvas.width,
        y: Math.random() * particleCanvas.height,
        vx: (Math.random() - 0.5) * 0.4, // slow drift
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2 + 1, // 1 – 3 px
        opacity: Math.random() * 0.4 + 0.1, // 0.1 – 0.5
        color:
          PARTICLE_COLORS[
            Math.floor(Math.random() * PARTICLE_COLORS.length)
          ],
      };
    }

    /** Initialise the particle array */
    function initParticles() {
      particles = [];
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push(createParticle());
      }
    }

    /** Main animation loop */
    function animateParticles() {
      ctx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);

      const w = particleCanvas.width;
      const h = particleCanvas.height;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Update position
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around edges
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        // Draw particle with glow
        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Draw connections to nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < CONNECTION_DISTANCE) {
            // Alpha fades as distance increases
            const alpha = (1 - dist / CONNECTION_DISTANCE) * 0.15;
            ctx.save();
            ctx.strokeStyle = `rgba(0, 229, 255, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      particleAnimId = requestAnimationFrame(animateParticles);
    }

    // If user prefers reduced motion, draw a single static frame
    resizeCanvas();
    initParticles();

    if (prefersReducedMotion) {
      // Draw once so the visual is still present, but don't loop
      animateParticles();
      cancelAnimationFrame(particleAnimId);
      particleAnimId = null;
    } else {
      animateParticles();
    }

    // Debounced resize handler — re-fits canvas and redistributes particles
    window.addEventListener(
      'resize',
      debounce(() => {
        resizeCanvas();
        initParticles();
      }, 200),
      { passive: true }
    );
  }

  /* ==========================================================
   *  4. NAVBAR SCROLL CLASS
   * ========================================================== */

  const navbar = document.getElementById('navbar');

  if (navbar) {
    window.addEventListener(
      'scroll',
      () => {
        if (window.scrollY > 50) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
      },
      { passive: true }
    );
  }

  /* ==========================================================
   *  5. ACTIVE NAV-LINK ON SCROLL
   * ========================================================== */

  const navLinks = document.querySelectorAll('.nav-link[data-section]');

  /**
   * Walk through each section referenced by a nav-link and mark
   * the link whose section is closest to the top of the viewport.
   */
  function setActiveNavLink() {
    let currentSection = '';

    navLinks.forEach((link) => {
      const sectionId = link.getAttribute('data-section');
      const section = document.getElementById(sectionId);
      if (!section) return;

      const rect = section.getBoundingClientRect();
      // Section is "active" when its top is within the upper third
      if (rect.top <= 150 && rect.bottom > 150) {
        currentSection = sectionId;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle(
        'active',
        link.getAttribute('data-section') === currentSection
      );
    });
  }

  window.addEventListener('scroll', setActiveNavLink, { passive: true });

  /* ==========================================================
   *  6. SMOOTH SCROLL
   * ========================================================== */

  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('data-section');
      const target = document.getElementById(targetId);
      if (!target) return;

      target.scrollIntoView({ behavior: 'smooth' });

      // Close mobile menu if it's open (handled in §7)
      closeMobileMenu();
    });
  });

  /* ==========================================================
   *  7. MOBILE MENU TOGGLE
   * ========================================================== */

  const menuToggle = document.getElementById('menu-toggle');
  const navLinksContainer =
    document.getElementById('nav-links') ||
    document.querySelector('.nav-links');

  /** Close the mobile menu */
  function closeMobileMenu() {
    if (menuToggle && navLinksContainer) {
      menuToggle.classList.remove('active');
      navLinksContainer.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  }

  if (menuToggle && navLinksContainer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.classList.toggle('active');
      navLinksContainer.classList.toggle('active');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close menu when clicking a nav-link (already handled in §6)
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (
        !menuToggle.contains(e.target) &&
        !navLinksContainer.contains(e.target)
      ) {
        closeMobileMenu();
      }
    });
  }

  /* ==========================================================
   *  8. FADE-UP ON SCROLL (Intersection Observer)
   * ========================================================== */

  const fadeUpElements = document.querySelectorAll('.fade-up');

  if (fadeUpElements.length) {
    const fadeObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // If reduced motion, show immediately (no transition delay)
            if (prefersReducedMotion) {
              entry.target.style.transitionDelay = '0s';
            }
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // only once
          }
        });
      },
      { threshold: 0.1 }
    );

    fadeUpElements.forEach((el) => fadeObserver.observe(el));
  }

  /* ==========================================================
   *  9. TYPING ANIMATION
   * ========================================================== */

  const typedTextEl = document.getElementById('typed-text');

  if (typedTextEl) {
    const WORDS = ['HUMAN.', 'ORDINARY.', 'LIMITED.', 'THE SAME.'];
    const TYPE_SPEED = 100; // ms per character
    const DELETE_SPEED = 60;
    const PAUSE_AFTER_WORD = 2000;
    const PAUSE_BEFORE_NEXT = 500;
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeLoop() {
      const currentWord = WORDS[wordIndex];

      if (!isDeleting) {
        // Typing forward
        charIndex++;
        typedTextEl.textContent = currentWord.slice(0, charIndex);

        if (charIndex === currentWord.length) {
          // Finished typing — pause, then start deleting
          isDeleting = true;
          setTimeout(typeLoop, PAUSE_AFTER_WORD);
          return;
        }
        setTimeout(typeLoop, TYPE_SPEED);
      } else {
        // Deleting backward
        charIndex--;
        typedTextEl.textContent = currentWord.slice(0, charIndex);

        if (charIndex === 0) {
          // Finished deleting — move to next word
          isDeleting = false;
          wordIndex = (wordIndex + 1) % WORDS.length;
          setTimeout(typeLoop, PAUSE_BEFORE_NEXT);
          return;
        }
        setTimeout(typeLoop, DELETE_SPEED);
      }
    }

    // Start typing
    typeLoop();
  }

  /* ==========================================================
   *  10. TILT-CARD 3D HOVER EFFECT
   * ========================================================== */

  const tiltCards = document.querySelectorAll('.tilt-card');

  if (tiltCards.length && !prefersReducedMotion) {
    tiltCards.forEach((card) => {
      let tiltRafId = null;

      card.addEventListener(
        'mousemove',
        (e) => {
          if (tiltRafId) cancelAnimationFrame(tiltRafId);

          tiltRafId = requestAnimationFrame(() => {
            const rect = card.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            // Normalise mouse position to [-1, 1]
            const normX = (e.clientX - centerX) / (rect.width / 2);
            const normY = (e.clientY - centerY) / (rect.height / 2);

            const maxDeg = 8;
            // rotateX is inverted: moving mouse up → positive rotation
            const rotateX = -normY * maxDeg;
            const rotateY = normX * maxDeg;

            card.style.willChange = 'transform';
            card.style.transform =
              `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

            // Position card-glow highlight (percentage-based)
            const percentX = ((e.clientX - rect.left) / rect.width) * 100;
            const percentY = ((e.clientY - rect.top) / rect.height) * 100;

            const glow = card.querySelector('.card-glow');
            if (glow) {
              glow.style.background =
                `radial-gradient(circle at ${percentX}% ${percentY}%, rgba(0,229,255,0.15), transparent 60%)`;
            }

            tiltRafId = null;
          });
        },
        { passive: true }
      );

      card.addEventListener('mouseleave', () => {
        if (tiltRafId) cancelAnimationFrame(tiltRafId);
        card.style.willChange = 'auto';
        card.style.transform =
          'perspective(800px) rotateX(0deg) rotateY(0deg)';

        const glow = card.querySelector('.card-glow');
        if (glow) {
          glow.style.background = 'transparent';
        }
      });
    });
  }

  /* ==========================================================
   *  11. MAGNETIC BUTTON EFFECT
   * ========================================================== */

  const magneticBtns = document.querySelectorAll('.magnetic-btn');

  if (magneticBtns.length) {
    magneticBtns.forEach((btn) => {
      btn.addEventListener(
        'mousemove',
        (e) => {
          const rect = btn.getBoundingClientRect();
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;
          const dx = e.clientX - centerX;
          const dy = e.clientY - centerY;
          const dist = Math.sqrt(dx * dx + dy * dy);

          // Magnetic pull range — half of the element's diagonal
          const range =
            Math.sqrt(rect.width * rect.width + rect.height * rect.height) /
            2;

          if (dist < range) {
            // Max 5 px offset
            const pull = Math.min(5, (1 - dist / range) * 5);
            const angle = Math.atan2(dy, dx);
            const tx = Math.cos(angle) * pull;
            const ty = Math.sin(angle) * pull;
            btn.style.transform = `translate(${tx}px, ${ty}px)`;
          }

          // Update CSS custom properties for glow position (%)
          const percentX = ((e.clientX - rect.left) / rect.width) * 100;
          const percentY = ((e.clientY - rect.top) / rect.height) * 100;
          btn.style.setProperty('--x', `${percentX}%`);
          btn.style.setProperty('--y', `${percentY}%`);

          // Also update child .btn-glow if present
          const btnGlow = btn.querySelector('.btn-glow');
          if (btnGlow) {
            btnGlow.style.left = `${percentX}%`;
            btnGlow.style.top = `${percentY}%`;
          }
        },
        { passive: true }
      );

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0, 0)';
      });
    });
  }

  /* ==========================================================
   *  12. ANIMATED COUNTERS
   * ========================================================== */

  const counters = document.querySelectorAll('.counter[data-target]');

  if (counters.length) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const el = entry.target;
          const target = parseFloat(el.getAttribute('data-target'));
          const duration = 2500; // ms
          const start = performance.now();

          function tick(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const value = easeOutQuad(progress) * target;

            // Show integer for values >= 10, otherwise integer too
            el.textContent =
              target >= 100
                ? Math.round(value)
                : target < 10
                  ? Math.round(value)
                  : Math.round(value);

            if (progress < 1) {
              requestAnimationFrame(tick);
            } else {
              // Ensure final value is exact
              el.textContent = Math.round(target);
            }
          }

          requestAnimationFrame(tick);
          observer.unobserve(el); // only once
        });
      },
      { threshold: 0.1 }
    );

    counters.forEach((el) => counterObserver.observe(el));
  }

  /* ==========================================================
   *  13. DASHBOARD ANIMATIONS
   *      (progress bars, metric values, gauge circles)
   * ========================================================== */

  const dashboardSection = document.querySelector('.dashboard');

  if (dashboardSection) {
    const dashboardObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          // --- a. Progress-fill bars ---
          const fills = dashboardSection.querySelectorAll(
            '.progress-fill[data-width]'
          );
          fills.forEach((bar) => {
            const targetWidth = bar.getAttribute('data-width');
            // Small delay so the transition is visible after observer fires
            requestAnimationFrame(() => {
              bar.style.width = `${targetWidth}%`;
            });
          });

          // --- b. Metric values (count up with %) ---
          const metrics = dashboardSection.querySelectorAll(
            '.metric-value[data-target]'
          );
          metrics.forEach((el) => {
            const target = parseFloat(el.getAttribute('data-target'));
            const duration = 2000;
            const start = performance.now();

            function tickMetric(now) {
              const progress = Math.min((now - start) / duration, 1);
              const value = Math.round(easeOutQuad(progress) * target);
              el.textContent = `${value}%`;
              if (progress < 1) requestAnimationFrame(tickMetric);
              else el.textContent = `${Math.round(target)}%`;
            }

            requestAnimationFrame(tickMetric);
          });

          // --- c. Gauge circles (SVG stroke-dashoffset) ---
          const gauges = dashboardSection.querySelectorAll(
            '.gauge-circle[data-percent]'
          );
          const FULL_DASH = 326.7; // circumference for r≈52

          gauges.forEach((circle) => {
            const percent = parseFloat(
              circle.getAttribute('data-percent')
            );
            const targetOffset = FULL_DASH - (FULL_DASH * percent) / 100;

            // Start fully hidden
            circle.style.strokeDashoffset = FULL_DASH;

            // Animate after a paint
            requestAnimationFrame(() => {
              circle.style.transition = 'stroke-dashoffset 1.8s ease';
              circle.style.strokeDashoffset = targetOffset;
            });
          });

          observer.unobserve(entry.target); // only once
        });
      },
      { threshold: 0.15 }
    );

    dashboardObserver.observe(dashboardSection);
  }

  /* ==========================================================
   *  14. ACTIVITY LOG ANIMATION
   * ========================================================== */

  const logEntries = document.getElementById('log-entries');

  if (logEntries) {
    const LOG_MESSAGES = [
      { tag: 'SCAN', msg: 'Perimeter sweep complete' },
      { tag: 'AI', msg: 'Pattern analysis updated' },
      { tag: 'NET', msg: 'Node 47 synchronized' },
      { tag: 'SEC', msg: 'Threat level: minimal' },
      { tag: 'SYS', msg: 'Memory optimization complete' },
      { tag: 'QUANTUM', msg: 'Entanglement stable' },
      { tag: 'NEURAL', msg: 'Pathway reinforcement done' },
      { tag: 'DATA', msg: 'Backup cycle initiated' },
    ];

    let logMsgIndex = 0;
    const MAX_ENTRIES = 20;

    /** Pad a number to two digits */
    function pad(n) {
      return n.toString().padStart(2, '0');
    }

    function addLogEntry() {
      const now = new Date();
      const time = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

      const { tag, msg } = LOG_MESSAGES[logMsgIndex];
      logMsgIndex = (logMsgIndex + 1) % LOG_MESSAGES.length;

      const entry = document.createElement('div');
      entry.className = 'log-entry';
      entry.innerHTML =
        `<span class="log-time">${time}</span>` +
        `<span class="log-msg">[${tag}] ${msg}</span>`;

      logEntries.appendChild(entry);

      // Enforce max entries
      while (logEntries.children.length > MAX_ENTRIES) {
        logEntries.removeChild(logEntries.firstChild);
      }

      // Auto-scroll to bottom
      logEntries.scrollTop = logEntries.scrollHeight;
    }

    // Fire every 4 seconds
    setInterval(addLogEntry, 4000);

    // Seed with one entry immediately so the log isn't empty
    addLogEntry();
  }

  /* ==========================================================
   *  15. TIMELINE PROGRESS
   * ========================================================== */

  const timelineProgress = document.getElementById('timeline-progress');
  const technologySection = document.querySelector('.technology');
  const timelineItems = document.querySelectorAll('.timeline-item');

  if (timelineProgress && technologySection) {
    window.addEventListener(
      'scroll',
      () => {
        const rect = technologySection.getBoundingClientRect();
        const sectionHeight = technologySection.offsetHeight;
        const viewportH = window.innerHeight;

        // How far the section has scrolled through the viewport (0 → 1)
        const scrolled = Math.min(
          Math.max((viewportH - rect.top) / (sectionHeight + viewportH), 0),
          1
        );

        timelineProgress.style.height = `${scrolled * 100}%`;
      },
      { passive: true }
    );
  }

  if (timelineItems.length) {
    const timelineObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.2 }
    );

    timelineItems.forEach((item) => timelineObserver.observe(item));
  }

  /* ==========================================================
   *  16. PARALLAX EFFECTS
   * ========================================================== */

  if (!prefersReducedMotion) {
    const glowOrbs = document.querySelectorAll('.glow-orb');
    const heroVisual = document.querySelector('.hero-visual');
    let parallaxTicking = false;

    function applyParallax() {
      const scrollY = window.scrollY;

      // Orbs move at different speeds
      glowOrbs.forEach((orb, i) => {
        const speed = 0.03 + i * 0.015; // varied per orb
        orb.style.transform = `translateY(${scrollY * speed}px)`;
      });

      // Hero visual — very subtle
      if (heroVisual) {
        heroVisual.style.transform = `translateY(${scrollY * 0.02}px)`;
      }

      parallaxTicking = false;
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!parallaxTicking) {
          parallaxTicking = true;
          requestAnimationFrame(applyParallax);
        }
      },
      { passive: true }
    );
  }

  /* ==========================================================
   *  17. REDUCED MOTION OVERRIDES
   *  (Most guards are already in-line above; this section
   *   handles any remaining global adjustments.)
   * ========================================================== */

  if (prefersReducedMotion) {
    // Make sure all fade-up elements are visible immediately
    document.querySelectorAll('.fade-up').forEach((el) => {
      el.classList.add('visible');
      el.style.transitionDelay = '0s';
      el.style.transitionDuration = '0s';
    });

    // Tilt cards — ensure transforms are reset
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.style.transform = 'none';
    });
  }

  /* ==========================================================
   *  18. PERFORMANCE — additional passive listeners & cleanup
   *  (Debounced resize is handled per feature above.
   *   All scroll listeners use { passive: true }.)
   * ========================================================== */

  // Nothing extra needed — all handlers are already optimised.
  // This section exists as a placeholder for future teardown
  // logic (e.g., SPA unmount) if the architecture evolves.
});
