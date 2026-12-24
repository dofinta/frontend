const HEADER_OFFSET = 64;
const SCROLL_DURATION = 600;

let pendingSection: string | null = null;

function easeInOut(t: number) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function animateScrollTo(top: number) {
  const target = Math.max(0, top);
  const start = window.scrollY;
  const distance = target - start;

  const prefersReduced =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced || Math.abs(distance) < 1) {
    window.scrollTo(0, target);
    return;
  }

  const startTime = performance.now();

  const step = (now: number) => {
    const progress = Math.min(1, (now - startTime) / SCROLL_DURATION);
    window.scrollTo(0, start + distance * easeInOut(progress));
    if (progress < 1) {
      requestAnimationFrame(step);
    }
  };

  requestAnimationFrame(step);
}

export function scrollToSection(id: string) {
  if (id === "top") {
    animateScrollTo(0);
    return;
  }

  const target = document.getElementById(id);
  if (!target) {
    return;
  }

  const top = target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
  animateScrollTo(top);
}

export function requestSectionScroll(id: string) {
  pendingSection = id;
}

export function flushPendingSectionScroll() {
  if (!pendingSection) {
    return;
  }

  const id = pendingSection;
  pendingSection = null;
  requestAnimationFrame(() => requestAnimationFrame(() => scrollToSection(id)));
}
