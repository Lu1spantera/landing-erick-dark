document.addEventListener('DOMContentLoaded', () => {

  // --- PARTICLE FIELD GENERATOR ---
  const particleField = document.getElementById('particle-field');
  if (particleField) {
    const particleCount = 40;
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.classList.add('particle');
      particle.style.left = Math.random() * 100 + '%';
      particle.style.width = (Math.random() * 3 + 1) + 'px';
      particle.style.height = particle.style.width;
      particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
      particle.style.animationDelay = (Math.random() * 15) + 's';
      particle.style.opacity = Math.random() * 0.5 + 0.1;
      particleField.appendChild(particle);
    }
  }

  // --- MOUSE FOLLOWER ---
  const mouseFollower = document.getElementById('mouse-follower');
  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  if (mouseFollower) {
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function animateFollower() {
      followerX += (mouseX - followerX) * 0.08;
      followerY += (mouseY - followerY) * 0.08;
      mouseFollower.style.left = followerX + 'px';
      mouseFollower.style.top = followerY + 'px';
      requestAnimationFrame(animateFollower);
    }
    animateFollower();
  }

  // --- PARALLAX SCROLL EFFECT ---
  const parallaxLayers = document.querySelectorAll('.parallax-layer');

  function updateParallax() {
    const scrollY = window.pageYOffset;
    parallaxLayers.forEach(layer => {
      const speed = parseFloat(layer.dataset.parallaxSpeed) || 0.02;
      const yPos = -(scrollY * speed * 100);
      layer.style.transform = `translate3d(0, ${yPos}px, 0)`;
    });
    requestAnimationFrame(updateParallax);
  }
  requestAnimationFrame(updateParallax);

  // --- SCROLL REVEAL (Intersection Observer) ---
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // --- HEADER SCROLL EFFECT ---
  const header = document.querySelector('header');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 80) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
  }, { passive: true });

  // --- DIAMOND INTERACTIVE ---
  const diamondScene = document.getElementById('diamond-scene');
  const diamondWrapper = document.querySelector('.diamond-wrapper');

  if (diamondScene && diamondWrapper) {
    diamondScene.addEventListener('mousemove', (e) => {
      const rect = diamondScene.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      
      const moveX = x * 40;
      const moveY = y * 40;
      const rotateX = y * -20;
      const rotateY = x * 20;

      diamondWrapper.style.animation = 'none';
      diamondWrapper.style.transform = `translate(${moveX}px, ${moveY}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    diamondScene.addEventListener('mouseleave', () => {
      diamondWrapper.style.transition = 'transform 0.6s ease-out';
      diamondWrapper.style.transform = 'translate(0, 0) rotateX(10deg) rotateY(0deg)';
      setTimeout(() => {
        diamondWrapper.style.transition = '';
        diamondWrapper.style.animation = 'diamond-float 6s ease-in-out infinite';
      }, 600);
    });
  }

  // --- DYNAMIC CARD LIGHTING (mouse-follow glow) ---
  const interactiveCards = document.querySelectorAll('.glass-card-interactive');

  interactiveCards.forEach(card => {
    const glow = card.querySelector('.card-glow');
    if (!glow) return;

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      glow.style.left = x + 'px';
      glow.style.top = y + 'px';
    });
  });

  // --- SMOOTH SCROLL FOR ANCHOR LINKS ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId && targetId.startsWith('#')) {
        e.preventDefault();
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          const headerHeight = header ? header.offsetHeight : 0;
          const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // --- FORM SUBMISSION VIA FORMSUBMIT.CO ---
  const leadForm = document.getElementById('lead-form');

  if (leadForm) {
    leadForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(leadForm);
      const submitBtn = leadForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;

      submitBtn.textContent = 'Enviando...';
      submitBtn.disabled = true;

      try {
        const response = await fetch('https://formsubmit.co/ajax/ericckwshere@gmail.com', {
          method: 'POST',
          body: formData,
          headers: {
            'Accept': 'application/json'
          }
        });

        if (response.ok) {
          leadForm.innerHTML = `
            <div style="text-align: center; padding: 40px 0;">
              <div style="width: 64px; height: 64px; border-radius: 50%; background: linear-gradient(135deg, var(--gold), var(--gold-soft)); color: var(--bg-deep); display: flex; align-items: center; justify-content: center; font-size: 1.75rem; margin: 0 auto 20px auto; box-shadow: 0 8px 32px rgba(var(--gold-rgb), 0.4);">✓</div>
              <h3 style="font-family: var(--font-display); font-size: 1.25rem; font-weight: 700; color: var(--text); margin-bottom: 8px;">¡Solicitud enviada!</h3>
              <p style="color: var(--text-secondary); font-size: 0.9rem;">Te contactaré por WhatsApp en menos de 2 horas.</p>
            </div>
          `;
        } else {
          submitBtn.textContent = 'Error, intenta de nuevo';
          submitBtn.disabled = false;
        }
      } catch (error) {
        submitBtn.textContent = 'Error, intenta de nuevo';
        submitBtn.disabled = false;
      }
    });
  }

  // --- COUNTER ANIMATION FOR STATS ---
  const statNumbers = document.querySelectorAll('.hero-stat-number, .metric-number');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.animated) {
        entry.target.dataset.animated = 'true';
        animateCounter(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => counterObserver.observe(el));

  function animateCounter(el) {
    const text = el.textContent;
    const match = text.match(/(\d+)/);
    if (!match) return;
    
    const target = parseInt(match[1]);
    const prefix = text.substring(0, text.indexOf(match[1]));
    const suffix = text.substring(text.indexOf(match[1]) + match[1].length);
    const duration = 2000;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      el.innerHTML = prefix + current + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

});
