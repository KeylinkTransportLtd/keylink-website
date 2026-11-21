(() => {
  const grid = document.querySelector('#specializations .spec-grid');
  if (!grid) return;

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      grid.classList.remove('is-pending');
      grid.classList.add('is-visible');
      observer.disconnect();
    }, { threshold: 0.12 });

    grid.classList.add('is-pending');
    observer.observe(grid);
  }

  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  grid.addEventListener('pointermove', (event) => {
    if (!finePointer.matches || event.pointerType === 'touch') return;
    const card = event.target.closest('.spec-card');
    if (!card) return;

    const { left, top } = card.getBoundingClientRect();
    card.style.setProperty('--spec-x', `${event.clientX - left}px`);
    card.style.setProperty('--spec-y', `${event.clientY - top}px`);
  });
})();
