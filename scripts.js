/* ==========================================================================
   BMW i8 PREMIUM WEBSITE INTERACTIVE JS CONTROLLER
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Register GSAP ScrollTrigger
  gsap.registerPlugin(ScrollTrigger);

  // 1. Initialize Lenis Smooth Scroll
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 1,
    infinite: false,
  });

  // Connect Lenis to GSAP Ticker
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // 2. Navigation Scroll Effect
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // 3. Smooth Scroll to Anchors
  document.querySelectorAll('a[href^="#"], .scroll-indicator').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      let targetId = this.getAttribute('href');
      if (!targetId && this.classList.contains('scroll-indicator')) {
        targetId = '#stats';
      }
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        lenis.scrollTo(targetElement, {
          offset: -80,
          duration: 1.5,
        });
      }
    });
  });

  // 4. Hero Section Entrance Animation
  const heroTl = gsap.timeline();
  
  heroTl.from('.navbar', {
    y: -100,
    opacity: 0,
    duration: 1,
    ease: 'power4.out'
  })
  .from('.hero-subtitle', {
    x: -30,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out'
  }, '-=0.5')
  .from('.hero-title', {
    y: 50,
    opacity: 0,
    duration: 1,
    ease: 'power4.out'
  }, '-=0.6')
  .from('.hero-desc', {
    y: 30,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out'
  }, '-=0.6')
  .from('.hero-btn-group .btn', {
    y: 20,
    opacity: 0,
    duration: 0.6,
    stagger: 0.15,
    ease: 'power2.out'
  }, '-=0.5')
  .from('.hero-image-container', {
    scale: 0.9,
    x: 100,
    opacity: 0,
    duration: 1.5,
    ease: 'power4.out'
  }, '-=1.2')
  .from('.scroll-indicator', {
    opacity: 0,
    y: -10,
    duration: 0.5,
    ease: 'power2.out'
  }, '-=0.3');

  // Parallax Float effect on Hero Image with Mouse Move
  const heroImage = document.querySelector('.hero-image');
  const heroWrapper = document.getElementById('hero');
  
  if (heroImage && heroWrapper) {
    heroWrapper.addEventListener('mousemove', (e) => {
      const { clientX, clientY } = e;
      const xPos = (clientX - window.innerWidth / 2) * 0.015;
      const yPos = (clientY - window.innerHeight / 2) * 0.015;
      
      gsap.to(heroImage, {
        x: xPos,
        y: yPos,
        duration: 1,
        ease: 'power2.out'
      });
    });
  }

  // 5. ScrollTrigger General Reveals
  const revealElements = document.querySelectorAll('.fade-up, .slide-in-left, .slide-in-right');
  revealElements.forEach(el => {
    gsap.to(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
      opacity: 1,
      y: 0,
      x: 0,
      duration: 1.2,
      ease: 'power3.out'
    });
  });

  // 6. Stats Counter Animation
  const statNumbers = document.querySelectorAll('.stat-number span.num');
  statNumbers.forEach(stat => {
    const target = parseFloat(stat.getAttribute('data-target'));
    const isDecimal = stat.getAttribute('data-decimal') === 'true';
    
    const obj = { value: 0 };
    
    gsap.to(obj, {
      scrollTrigger: {
        trigger: stat,
        start: 'top 85%',
      },
      value: target,
      duration: 2,
      ease: 'power2.out',
      onUpdate: () => {
        if (isDecimal) {
          stat.textContent = obj.value.toFixed(1);
        } else {
          stat.textContent = Math.floor(obj.value);
        }
      }
    });
  });

  // 7. Design Showcase Parallax Image
  const designImage = document.querySelector('.design-image');
  if (designImage) {
    gsap.to(designImage, {
      scrollTrigger: {
        trigger: '.design-image-container',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      },
      yPercent: -15,
      ease: 'none'
    });
  }

  // 8. Hybrid Technology Bar Animations
  const techBars = document.querySelectorAll('.meter-fill');
  techBars.forEach(bar => {
    const targetPercent = bar.getAttribute('data-percent');
    
    gsap.to(bar, {
      scrollTrigger: {
        trigger: '.powertrain-meters',
        start: 'top 80%',
      },
      scaleX: targetPercent / 100,
      duration: 1.5,
      ease: 'power3.out'
    });
  });

  // 9. Interactive 3D Card Tilt on Interior Cards
  const tiltCards = document.querySelectorAll('.interior-list-card');
  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const xc = rect.width / 2;
      const yc = rect.height / 2;
      
      // Calculate rotation degree (max 8 degrees)
      const angleX = (yc - y) / yc * 8;
      const angleY = (x - xc) / xc * 8;
      
      gsap.to(card, {
        rotateX: angleX,
        rotateY: angleY,
        transformPerspective: 600,
        scale: 1.02,
        duration: 0.3,
        ease: 'power2.out'
      });
    });

    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        duration: 0.5,
        ease: 'power3.out'
      });
    });
  });

  // 10. Gallery Grid Filter & Lightbox Trigger
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.querySelector('.lightbox');
  const lightboxImg = lightbox.querySelector('img');
  const lightboxClose = lightbox.querySelector('.lightbox-close');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (img && lightbox && lightboxImg) {
        lightboxImg.src = img.src.replace('hero.png', 'hero.png'); // fallback check
        lightbox.classList.add('active');
        lenis.stop(); // Pause body scroll while open
      }
    });
  });

  if (lightbox && lightboxClose) {
    const closeLightbox = () => {
      lightbox.classList.remove('active');
      lenis.start(); // Resume scrolling
    };

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    // Close on ESC key
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
      }
    });
  }

  // 11. CTA Gradient Pulse
  const ctaBox = document.querySelector('.cta-box');
  if (ctaBox) {
    ctaBox.addEventListener('mousemove', (e) => {
      const rect = ctaBox.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const glow = ctaBox.querySelector('.cta-glow-bg');
      if (glow) {
        gsap.to(glow, {
          x: x - rect.width / 2,
          y: y - rect.height / 2,
          duration: 0.8,
          ease: 'power3.out'
        });
      }
    });
  }
});
