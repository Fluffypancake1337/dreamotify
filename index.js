(function () {
  'use strict';

  const revealElements = document.querySelectorAll(
    '.reveal, .reveal-left, .reveal-right, .reveal-scale, .fcard'
  );

  revealElements.forEach(function (el) {
    const delay = el.dataset.delay;
    if (delay) {
      el.style.transitionDelay = delay + 'ms';
    }
  });

  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -80px 0px'
  });

  revealElements.forEach(function (el) {
    revealObserver.observe(el);
  });

  const divider = document.getElementById('divider');

  if (divider) {
    const dividerObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          dividerObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    dividerObserver.observe(divider);
  }

  function createSnowfall() {
    const container = document.getElementById('snowfall');
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const count = window.innerWidth < 768 ? 20 : 40;

    for (let i = 0; i < count; i++) {
      const flake = document.createElement('span');
      flake.className = 'snowflake';

      const size = 1.5 + Math.random() * 2.5;
      flake.style.left = Math.random() * 100 + 'vw';
      flake.style.width = size + 'px';
      flake.style.height = size + 'px';
      flake.style.animationDuration = (10 + Math.random() * 16) + 's';
      flake.style.animationDelay = (-Math.random() * 26) + 's';
      flake.style.opacity = 0.15 + Math.random() * 0.35;

      container.appendChild(flake);
    }
  }

  createSnowfall();
})();
