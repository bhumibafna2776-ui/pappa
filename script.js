/* ============================================================
   FATHER'S DAY — script.js
   All interactive features, animations, and effects
   ============================================================ */

/* ────────────────────────────────────────────────────────────
   ✏️  CUSTOMISE HERE — your personal messages
──────────────────────────────────────────────────────────────*/
const typewriterMessages = [
  "Dad, words fall short every time I try to describe what you mean to me. You are the reason I know what true strength looks like — not the loud kind, but the quiet, steady, unshakeable kind.",
  "In every version of my life, you are the constant. The one who showed up, who stayed up, who never gave up. Thank you for being everything a father could be, and more.",
  "I carry pieces of you in everything I do — the way I work, the way I love, the way I try to be kind. You are woven into who I am, and I am endlessly grateful for that."
];

// ✏️  EDIT: Change this to your personal letter to your dad
const specialMessage = `Every morning I wake up grateful that the universe decided to make you my dad. You taught me that love is a verb — something you do every single day, in a thousand small ways.

You showed me how to be patient with the hard things, how to laugh at the rest, and how to never stop caring about the people who matter.

I don't say this enough, but you are my hero. Not because you're perfect, but because you try — always — and that is everything.

Thank you, Dad. For all of it.

Happy Father's Day. I love you more than any words on a screen could ever hold. 💛`;

/* ────────────────────────────────────────────────────────────
   1. DYNAMIC TIME GREETING
──────────────────────────────────────────────────────────────*/
(function setGreeting() {
  const hour = new Date().getHours();
  let greeting = '';
  if (hour >= 5  && hour < 12) greeting = '☀️  Good morning — a beautiful day to celebrate Dad';
  else if (hour >= 12 && hour < 17) greeting = '🌤️  Good afternoon — happy celebrating, Dad';
  else if (hour >= 17 && hour < 21) greeting = '🌇  Good evening — hope Dad had a wonderful day';
  else greeting = '🌙  Happy Father\'s Day, even at this hour';
  const el = document.getElementById('timeGreeting');
  if (el) el.textContent = greeting;
})();

/* ────────────────────────────────────────────────────────────
   2. PARTICLE CANVAS BACKGROUND
──────────────────────────────────────────────────────────────*/
(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  const ctx    = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const PARTICLE_COUNT = Math.min(90, Math.floor(window.innerWidth / 14));

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x    = Math.random() * W;
      this.y    = Math.random() * H;
      this.r    = Math.random() * 1.5 + 0.3;
      this.dx   = (Math.random() - 0.5) * 0.35;
      this.dy   = -(Math.random() * 0.4 + 0.1);
      this.alpha = Math.random() * 0.5 + 0.15;
      this.gold  = Math.random() > 0.6;
    }
    update() {
      this.x += this.dx;
      this.y += this.dy;
      if (this.y < -10) { this.y = H + 10; this.x = Math.random() * W; }
      if (this.x < -10 || this.x > W + 10) this.x = Math.random() * W;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.gold
        ? `rgba(201, 168, 76, ${this.alpha})`
        : `rgba(245, 240, 232, ${this.alpha * 0.5})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

  function tick() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(tick);
  }
  tick();
})();

/* ────────────────────────────────────────────────────────────
   3. MOUSE-FOLLOW GLOW
──────────────────────────────────────────────────────────────*/
(function initMouseGlow() {
  const glow = document.getElementById('mouseGlow');
  let mx = -999, my = -999;
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    glow.style.left = mx + 'px';
    glow.style.top  = my + 'px';
  });
  document.addEventListener('mouseleave', () => { glow.style.opacity = '0'; });
  document.addEventListener('mouseenter', () => { glow.style.opacity = '1'; });
})();

/* ────────────────────────────────────────────────────────────
   4. CONFETTI ON LOAD
──────────────────────────────────────────────────────────────*/
(function launchConfetti() {
  const container = document.getElementById('confettiContainer');
  const colors = ['#c9a84c', '#e8c97a', '#f5f0e8', '#e8a0a0', '#a0c8e8', '#a0e8b8'];
  const shapes = ['■', '●', '▲', '★', '❤', '✦'];
  const count = 90;

  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'confetti-piece';
    p.textContent = shapes[Math.floor(Math.random() * shapes.length)];
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      color: ${colors[Math.floor(Math.random() * colors.length)]};
      font-size: ${Math.random() * 12 + 8}px;
      animation-duration: ${Math.random() * 2.5 + 2}s;
      animation-delay: ${Math.random() * 2}s;
      transform: rotate(${Math.random() * 360}deg);
    `;
    container.appendChild(p);
  }

  // Clean up after animation
  setTimeout(() => { container.innerHTML = ''; }, 6000);
})();

/* ────────────────────────────────────────────────────────────
   5. FLOATING HEARTS ON LOAD
──────────────────────────────────────────────────────────────*/
(function launchHearts() {
  const container = document.getElementById('floatingHearts');
  const heartEmojis = ['❤️', '🧡', '💛', '🌟', '✨', '💖'];

  function spawnHeart() {
    const h = document.createElement('div');
    h.className = 'float-heart';
    h.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    h.style.cssText = `
      left: ${Math.random() * 100}%;
      font-size: ${Math.random() * 18 + 12}px;
      animation-duration: ${Math.random() * 5 + 5}s;
      animation-delay: ${Math.random() * 3}s;
    `;
    container.appendChild(h);
    h.addEventListener('animationend', () => h.remove());
  }

  for (let i = 0; i < 18; i++) spawnHeart();
  // Spawn occasional hearts for 20s
  const interval = setInterval(spawnHeart, 700);
  setTimeout(() => clearInterval(interval), 20000);
})();

/* ────────────────────────────────────────────────────────────
   6. SCROLL REVEAL (IntersectionObserver)
──────────────────────────────────────────────────────────────*/
(function initScrollReveal() {
  const items = document.querySelectorAll('.reveal-item');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        // Stagger siblings
        const siblings = [...entry.target.parentElement.querySelectorAll('.reveal-item')];
        const delay = siblings.indexOf(entry.target) * 80;
        setTimeout(() => entry.target.classList.add('visible'), delay);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  items.forEach(el => io.observe(el));
})();

/* ────────────────────────────────────────────────────────────
   7. TYPEWRITER EFFECT
──────────────────────────────────────────────────────────────*/
(function initTypewriter() {
  const el = document.getElementById('typewriterText');
  if (!el) return;

  let msgIdx = 0, charIdx = 0, isDeleting = false, phase = 'typing';
  const TYPING_SPEED   = 38;
  const DELETING_SPEED = 18;
  const HOLD_MS        = 3200;
  const PAUSE_MS       = 800;

  // Only run when section is near viewport
  const section = document.getElementById('typewriterSection');
  let started = false;

  const io = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !started) { started = true; tick(); }
  }, { threshold: 0.3 });
  if (section) io.observe(section);

  function tick() {
    const msg = typewriterMessages[msgIdx];
    if (phase === 'typing') {
      el.textContent = msg.slice(0, ++charIdx);
      if (charIdx >= msg.length) { phase = 'hold'; setTimeout(tick, HOLD_MS); return; }
    } else if (phase === 'hold') {
      phase = 'deleting';
    } else if (phase === 'deleting') {
      el.textContent = msg.slice(0, --charIdx);
      if (charIdx === 0) {
        msgIdx = (msgIdx + 1) % typewriterMessages.length;
        phase = 'pause';
        setTimeout(() => { phase = 'typing'; tick(); }, PAUSE_MS);
        return;
      }
    }
    const speed = phase === 'deleting' ? DELETING_SPEED : TYPING_SPEED;
    setTimeout(tick, speed);
  }
})();

/* ────────────────────────────────────────────────────────────
   8. GALLERY 3D TILT
──────────────────────────────────────────────────────────────*/
(function initTilt() {
  const items = document.querySelectorAll('[data-tilt]');
  const STRENGTH = 12;

  items.forEach(el => {
    el.addEventListener('mousemove', e => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      el.style.transform = `perspective(800px) rotateY(${x * STRENGTH}deg) rotateX(${-y * STRENGTH}deg) scale(1.03)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
      el.style.transition = 'transform 0.6s ease';
    });
    el.addEventListener('mouseenter', () => {
      el.style.transition = 'transform 0.1s';
    });
  });
})();

/* ────────────────────────────────────────────────────────────
   9. PHOTO CAROUSEL
──────────────────────────────────────────────────────────────*/
(function initCarousel() {
  const track  = document.getElementById('carouselTrack');
  const slides = track ? track.querySelectorAll('.carousel-slide') : [];
  if (!slides.length) return;

  const dotsContainer = document.getElementById('carouselDots');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  let current = 0, autoTimer;

  // Build dots
  slides.forEach((_, i) => {
    const d = document.createElement('button');
    d.className = 'carousel-dot' + (i === 0 ? ' active' : '');
    d.setAttribute('aria-label', `Go to slide ${i + 1}`);
    d.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(d);
  });

  function goTo(idx) {
    current = (idx + slides.length) % slides.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    dotsContainer.querySelectorAll('.carousel-dot').forEach((d, i) =>
      d.classList.toggle('active', i === current)
    );
  }

  function autoAdvance() {
    autoTimer = setInterval(() => goTo(current + 1), 4500);
  }

  prevBtn && prevBtn.addEventListener('click', () => { clearInterval(autoTimer); goTo(current - 1); autoAdvance(); });
  nextBtn && nextBtn.addEventListener('click', () => { clearInterval(autoTimer); goTo(current + 1); autoAdvance(); });

  // Touch / swipe
  let touchX = 0;
  track.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend',   e => {
    const diff = touchX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) { clearInterval(autoTimer); goTo(current + (diff > 0 ? 1 : -1)); autoAdvance(); }
  });

  autoAdvance();
})();

/* ────────────────────────────────────────────────────────────
   10. MUSIC CONTROL
──────────────────────────────────────────────────────────────*/
(function initMusic() {
  const btn   = document.getElementById('musicBtn');
  const icon  = document.getElementById('musicIcon');
  const label = document.getElementById('musicLabel');
  const audio = document.getElementById('bgMusic');
  if (!btn || !audio) return;

  let playing = false;
  btn.addEventListener('click', () => {
    if (!audio.src || audio.src === window.location.href) {
      // No music file set — inform user
      label.textContent = 'Add music file ↑';
      setTimeout(() => { label.textContent = 'Play Music'; }, 2200);
      return;
    }
    if (playing) {
      audio.pause();
      icon.textContent = '♪';
      label.textContent = 'Play Music';
      playing = false;
    } else {
      audio.play().catch(() => {});
      icon.textContent = '⏸';
      label.textContent = 'Pause Music';
      playing = true;
    }
  });
})();

/* ────────────────────────────────────────────────────────────
   11. SURPRISE MODAL + FIREWORKS + MODAL TYPEWRITER
──────────────────────────────────────────────────────────────*/
(function initSurprise() {
  const openBtn  = document.getElementById('surpriseBtn');
  const modal    = document.getElementById('surpriseModal');
  const closeBtn = document.getElementById('modalClose');
  const textEl   = document.getElementById('modalText');
  if (!openBtn || !modal) return;

  let fireworkInterval, heartInterval;

  openBtn.addEventListener('click', () => {
    modal.setAttribute('aria-hidden', 'false');
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    startModalEffects();
    typeModalMessage();
  });

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    clearInterval(fireworkInterval);
    clearInterval(heartInterval);
    document.getElementById('modalHearts').innerHTML = '';
  }

  closeBtn && closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  /* Typewriter inside modal */
  function typeModalMessage() {
    if (!textEl) return;
    textEl.textContent = '';
    let i = 0;
    const msg = specialMessage;
    function step() {
      if (i < msg.length) {
        textEl.textContent += msg[i++];
        setTimeout(step, 24);
      }
    }
    step();
  }

  /* Fireworks */
  function startModalEffects() {
    launchModalHearts();
    launchFireworksEffect();
    fireworkInterval = setInterval(launchFireworksEffect, 1400);
    heartInterval    = setInterval(launchModalHearts, 1200);
  }

  function launchModalHearts() {
    const container = document.getElementById('modalHearts');
    if (!container) return;
    ['❤️','💛','🌟','✨','💖'].forEach(emoji => {
      const h = document.createElement('div');
      Object.assign(h.style, {
        position: 'absolute',
        left: Math.random() * 100 + '%',
        bottom: '0',
        fontSize: Math.random() * 16 + 12 + 'px',
        animation: `heartFloat ${Math.random() * 2 + 2}s linear forwards`,
        opacity: '0',
        pointerEvents: 'none'
      });
      h.textContent = emoji;
      container.appendChild(h);
      h.addEventListener('animationend', () => h.remove());
    });
  }

  /* Canvas-based fireworks */
  function launchFireworksEffect() {
    const container = document.getElementById('fireworksCanvas');
    if (!container) return;

    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
    canvas.width  = container.offsetWidth  || 600;
    canvas.height = container.offsetHeight || 400;
    container.innerHTML = '';
    container.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    const cx  = canvas.width  * (0.2 + Math.random() * 0.6);
    const cy  = canvas.height * (0.2 + Math.random() * 0.5);
    const sparks = [];
    const colors = ['#c9a84c','#e8c97a','#f5f0e8','#e8a0a0','#ffffff','#ffd700'];

    for (let i = 0; i < 60; i++) {
      const angle = (Math.PI * 2 / 60) * i + Math.random() * 0.2;
      const speed = Math.random() * 4 + 1.5;
      sparks.push({
        x: cx, y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        r: Math.random() * 2.5 + 1
      });
    }

    let frame;
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      sparks.forEach(s => {
        s.x  += s.vx;
        s.y  += s.vy;
        s.vy += 0.08;
        s.vx *= 0.98;
        s.alpha -= 0.018;
        ctx.globalAlpha = Math.max(s.alpha, 0);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.fill();
      });
      if (sparks[0].alpha > 0) frame = requestAnimationFrame(draw);
      else cancelAnimationFrame(frame);
    }
    draw();
  }
})();

/* ────────────────────────────────────────────────────────────
   12. PARALLAX HERO (subtle, performance-safe)
──────────────────────────────────────────────────────────────*/
(function initParallax() {
  const gradient = document.querySelector('.hero-bg-gradient');
  if (!gradient) return;
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const y = window.scrollY;
        gradient.style.transform = `translateY(${y * 0.3}px)`;
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
})();

/* ────────────────────────────────────────────────────────────
   13. HIDE SCROLL INDICATOR AFTER SCROLL
──────────────────────────────────────────────────────────────*/
(function hideScrollIndicator() {
  const indicator = document.querySelector('.scroll-indicator');
  if (!indicator) return;
  window.addEventListener('scroll', function onScroll() {
    if (window.scrollY > 80) {
      indicator.style.opacity = '0';
      indicator.style.transition = 'opacity 0.5s';
      window.removeEventListener('scroll', onScroll);
    }
  }, { passive: true });
})();

/* ────────────────────────────────────────────────────────────
   14. SECTION FADE-IN (non-reveal elements)
──────────────────────────────────────────────────────────────*/
(function initSectionFade() {
  const sections = document.querySelectorAll('.section');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.05 });

  sections.forEach(s => {
    s.style.opacity = '0';
    s.style.transform = 'translateY(20px)';
    s.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    io.observe(s);
  });

  // Hero always visible
  const hero = document.getElementById('hero');
  if (hero) { hero.style.opacity = '1'; hero.style.transform = 'none'; }
})();

console.log('%c❤️ Happy Father\'s Day! Made with love.', 'color:#c9a84c;font-size:16px;font-weight:bold;');
