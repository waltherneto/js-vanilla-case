export function debounce(fn, delay = 300) {
  let timerId = null;

  return function (...args) {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn.apply(this, args), delay);
  };
}

export function throttle(fn, delay = 1000) {
  let lastRun = 0;

  return function (...args) {
    const now = Date.now();
    if (now - lastRun >= delay) {
      lastRun = now;
      fn.apply(this, args);
    }
  };
}

export function scheduleRender(fn) {
  if ("requestAnimationFrame" in window) {
    window.requestAnimationFrame(fn);
    return;
  }

  setTimeout(fn, 16);
}