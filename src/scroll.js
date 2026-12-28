import Lenis from 'lenis';

let lenis = null;

/** Smooth scrolling and same-page links, for the whole site. Off for anyone who asks for less motion. */
export function startScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
  lenis = new Lenis({ lerp: 0.14 });
  let frame = requestAnimationFrame(function tick(t) {
    lenis.raf(t);
    frame = requestAnimationFrame(tick);
  });
  const click = (e) => {
    const a = e.target.closest?.('a[href*="#"]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || a.pathname !== window.location.pathname || a.hash.length < 2) return;
    const to = document.getElementById(a.hash.slice(1));
    if (!to) return;
    e.preventDefault();
    lenis.start();
    lenis.scrollTo(to, { offset: -10 - (parseFloat(getComputedStyle(to).scrollMarginTop) || 0) });
    window.history.pushState(null, '', a.hash);
    if (a.classList.contains('skip')) to.focus({ preventScroll: true });
  };
  document.addEventListener('click', click);
  return () => {
    cancelAnimationFrame(frame);
    document.removeEventListener('click', click);
    lenis.destroy();
    lenis = null;
  };
}

/** Hold the page still while the phone menu is open. */
export function pauseScroll(on) {
  if (on) lenis?.stop();
  else lenis?.start();
}
