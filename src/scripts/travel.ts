// A slow glide to a scene on the home page. The scene's photo starts dim and lights up on arrival.
const still = matchMedia('(prefers-reduced-motion: reduce)');
const ease = (p: number) => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2);
let stop: (() => void) | null = null;

export function travel(id: string): Promise<void> {
  stop?.();
  const el = document.getElementById(id);
  if (!el) return Promise.resolve();
  const arrive = () => {
    el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
  };
  const goal = () => Math.min(el.getBoundingClientRect().top + scrollY, document.documentElement.scrollHeight - innerHeight);
  // Recorded before moving, so the browser's Back button returns to this spot.
  if (location.hash !== `#${id}`) history.pushState(null, '', `#${id}`);
  if (still.matches) {
    scrollTo({ top: goal(), behavior: 'instant' });
    arrive();
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    const from = scrollY;
    const time = Math.min(2600, Math.max(1100, 900 + Math.abs(goal() - from) * 0.16));
    const t0 = performance.now();
    let on = true;
    el.classList.add('unlit');
    // Keeps the header out of the way, also when gliding up.
    const html = document.documentElement;
    html.classList.add('travelling');
    const end = (arrived: boolean) => {
      if (!on) return;
      on = false;
      stop = null;
      el.classList.remove('unlit');
      setTimeout(() => { if (!stop) html.classList.remove('travelling'); }, 120);
      for (const e of ['wheel', 'touchstart', 'keydown'] as const) removeEventListener(e, quit);
      removeEventListener('popstate', quit);
      if (arrived) arrive();
      resolve();
    };
    // The visitor can always take the page back.
    const quit = () => end(false);
    stop = quit;
    for (const e of ['wheel', 'touchstart', 'keydown'] as const) addEventListener(e, quit, { passive: true });
    addEventListener('popstate', quit);
    const step = (now: number) => {
      if (!on) return;
      const p = Math.min(1, Math.max(0, (now - t0) / time));
      scrollTo({ top: from + (goal() - from) * ease(p), behavior: 'instant' });
      if (p > 0.72) el.classList.remove('unlit');
      if (p < 1) requestAnimationFrame(step);
      else end(true);
    };
    requestAnimationFrame(step);
  });
}
