/* Lightweight entrance motion for the WebAura homepage. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = document.querySelectorAll('.section-head, .p-spotlight, .price-card, .process-step, .problem-item');
  if (reduce || !('IntersectionObserver' in window)) return;

  items.forEach(function (item, index) {
    item.classList.add('motion-ready');
    item.style.setProperty('--motion-delay', Math.min(index % 3, 2) * 70 + 'ms');
  });

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('motion-in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -4% 0px' });

  items.forEach(function (item) { observer.observe(item); });
})();
