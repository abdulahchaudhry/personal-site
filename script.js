/**
 * ABDULLAH CHAUDHRY PORTFOLIO - HIGH-PERFORMANCE INTERACTION & SCROLL ENGINE
 * Features: Viewport Tracker, Ghost Text Scrubbing, Magnetic Controls, 3D Tilt
 */

document.addEventListener('DOMContentLoaded', () => {
  const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // 1. DYNAMIC SYSTEM VALUES & LIVE CLOCK (PKT)
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const timeEl = document.getElementById('local-time');
  const updateTime = () => {
    if (!timeEl) return;
    const now = new Date();
    const options = { timeZone: 'Asia/Karachi', hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' };
    timeEl.textContent = `LHE // ${now.toLocaleTimeString('en-US', options)} PKT`;
  };
  updateTime();
  setInterval(updateTime, 1000);

  // 2. SCROLL PROGRESS LASER METER
  const scrollTracker = document.getElementById('scroll-tracker');
  const updateScrollProgress = () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = totalHeight > 0 ? window.scrollY / totalHeight : 0;
    if (scrollTracker) {
      scrollTracker.style.setProperty('--scroll-progress', progress.toFixed(4));
    }
  };
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  // 3. PERSISTENT NAVIGATION OBSERVER
  const nav = document.getElementById('site-nav');
  const sentinel = document.getElementById('top-sentinel');
  if (sentinel && nav) {
    const navObserver = new IntersectionObserver(([entry]) => {
      nav.classList.toggle('is-scrolled', !entry.isIntersecting);
    }, { rootMargin: '0px' });
    navObserver.observe(sentinel);
  }

  // 4. KINETIC GHOST TEXT SCRUBBING ON SCROLL
  const track = document.getElementById('projects-track');
  const ghost = document.getElementById('projects-ghost');

  if (track && ghost && !isReducedMotion) {
    const handleGhostScroll = () => {
      const rect = track.getBoundingClientRect();
      const scrollDist = track.offsetHeight - window.innerHeight;
      
      let progress = -rect.top / scrollDist;
      progress = Math.max(0, Math.min(1, progress));

      // Scrub horizontal text across scroll
      if (!CSS.supports('animation-timeline', 'scroll()')) {
        const xOffset = 5 - progress * 45;
        ghost.style.transform = `translate3d(${xOffset.toFixed(2)}%, 0, 0)`;
      }
    };

    window.addEventListener('scroll', handleGhostScroll, { passive: true });
    handleGhostScroll();
  }

  // 5. 3D TILT EFFECT ON CARDS & TERMINAL PREVIEW
  const tiltElements = document.querySelectorAll('[data-tilt]');
  if (isFinePointer && !isReducedMotion) {
    tiltElements.forEach(el => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rx = ((y - rect.height / 2) / (rect.height / 2)) * -5;
        const ry = ((x - rect.width / 2) / (rect.width / 2)) * 5;

        el.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
      });

      el.addEventListener('mouseleave', () => {
        el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
      });
    });
  }

  // 6. MAGNETIC BUTTON CONTROLS
  const magneticEls = document.querySelectorAll('[data-magnetic]');
  if (isFinePointer && !isReducedMotion) {
    magneticEls.forEach(el => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const deltaX = (e.clientX - centerX) * 0.28;
        const deltaY = (e.clientY - centerY) * 0.28;
        el.style.transform = `translate3d(${deltaX.toFixed(2)}px, ${deltaY.toFixed(2)}px, 0)`;
      });

      el.addEventListener('mouseleave', () => {
        el.style.transform = 'translate3d(0, 0, 0)';
      });
    });
  }

  // 7. SMOOTH CUSTOM HARDWARE CURSOR
  if (isFinePointer && !isReducedMotion) {
    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    document.documentElement.classList.add('has-cursor');

    let mouseX = -100, mouseY = -100;
    let ringX = -100, ringY = -100;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.classList.add('is-active');
      ring.classList.add('is-active');
      dot.style.transform = `translate3d(${mouseX - 2.5}px, ${mouseY - 2.5}px, 0)`;
    });

    const renderCursor = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      ring.style.transform = `translate3d(${ringX - 16}px, ${ringY - 16}px, 0)`;
      requestAnimationFrame(renderCursor);
    };
    renderCursor();

    const hoverTargets = document.querySelectorAll('a, button, [data-cursor="grow"], [data-tilt]');
    hoverTargets.forEach(target => {
      target.addEventListener('mouseenter', () => ring.classList.add('is-hover'));
      target.addEventListener('mouseleave', () => ring.classList.remove('is-hover'));
    });
  }

  // 8. CLIPBOARD COPY DISPATCH
  const copyBtn = document.getElementById('email-copy-trigger');
  const copyStatus = document.getElementById('copy-status');
  if (copyBtn && copyStatus) {
    copyBtn.addEventListener('click', async () => {
      const textToCopy = copyBtn.getAttribute('data-copy');
      try {
        await navigator.clipboard.writeText(textToCopy);
        copyStatus.textContent = '✓ Copied to clipboard [abdulah.chaudhry00@gmail.com]';
        setTimeout(() => {
          copyStatus.textContent = '';
        }, 3500);
      } catch (err) {
        copyStatus.textContent = 'Manual copy: abdulah.chaudhry00@gmail.com';
      }
    });
  }

  // 9. CROSS-BROWSER SCROLL REVEAL OBSERVER
  if (!CSS.supports('animation-timeline', 'view()') && !isReducedMotion) {
    const reveals = document.querySelectorAll('.reveal-scroll');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    reveals.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)';
      observer.observe(el);
    });
  }
});