(() => {
  const carousel = document.querySelector('#heroCarousel');
  if (!carousel) return;
  const track = carousel.querySelector('.hero-slide-track');
  const slides = [...carousel.querySelectorAll('.hero-slide')];
  const dots = [...carousel.querySelectorAll('[data-slide]')];
  const toggle = carousel.querySelector('#heroAutoplay');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0, playing = !reduced.matches, timer, inView = false, startX = null;
  function show(next) {
    index = (next + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    slides.forEach((slide, i) => slide.setAttribute('aria-hidden', String(i !== index)));
    dots.forEach((dot, i) => dot.setAttribute('aria-current', String(i === index)));
  }
  function schedule() {
    clearInterval(timer);
    toggle.textContent = playing ? 'Pausar slides' : 'Reproduzir slides';
    if (playing && inView && !document.hidden && !carousel.matches(':hover') && !carousel.contains(document.activeElement)) {
      timer = setInterval(() => show(index + 1), 5000);
    }
  }
  function manual(next) { show(next); schedule(); }
  carousel.querySelector('#heroPrevious').onclick = () => manual(index - 1);
  carousel.querySelector('#heroNext').onclick = () => manual(index + 1);
  dots.forEach(dot => dot.onclick = () => manual(Number(dot.dataset.slide)));
  toggle.onclick = () => { playing = !playing; schedule(); };
  carousel.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault(); manual(index + (event.key === 'ArrowRight' ? 1 : -1));
  });
  const viewport = carousel.querySelector('.hero-slide-window');
  viewport.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse') return;
    startX = event.clientX; clearInterval(timer);
    viewport.setPointerCapture(event.pointerId);
  });
  viewport.addEventListener('pointerup', event => {
    if (startX === null) return;
    const distance = event.clientX - startX; startX = null;
    if (Math.abs(distance) > 40) manual(index + (distance < 0 ? 1 : -1));
    else schedule();
  });
  viewport.addEventListener('pointercancel', () => { startX = null; schedule(); });
  carousel.addEventListener('mouseenter', schedule);
  carousel.addEventListener('mouseleave', schedule);
  carousel.addEventListener('focusin', schedule);
  carousel.addEventListener('focusout', () => requestAnimationFrame(schedule));
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', () => { playing = !reduced.matches; schedule(); });
  new IntersectionObserver(entries => { inView = entries[0].isIntersecting; schedule(); }, {threshold: .25}).observe(carousel);
  show(0); schedule();
})();
