let activeFrame = 0;

function easeOutQuint(t) {
  return 1 - Math.pow(1 - t, 5);
}

export function smoothScrollTo(targetOrId, offset = 84) {
  if (typeof window === "undefined") return;

  const target =
    typeof targetOrId === "string"
      ? document.getElementById(targetOrId.replace(/^#/, ""))
      : targetOrId;

  if (!target) return;

  const top = Math.max(
    0,
    target.getBoundingClientRect().top + window.scrollY - offset
  );

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo(0, top);
    return;
  }

  if (activeFrame) {
    cancelAnimationFrame(activeFrame);
    activeFrame = 0;
  }

  const startY = window.scrollY;
  const distance = top - startY;
  if (Math.abs(distance) < 2) return;

  const duration = 680;
  let startTime = null;

  const cancelOnInput = () => {
    if (activeFrame) {
      cancelAnimationFrame(activeFrame);
      activeFrame = 0;
    }
    window.removeEventListener("wheel", cancelOnInput);
    window.removeEventListener("touchstart", cancelOnInput);
  };

  window.addEventListener("wheel", cancelOnInput, { passive: true, once: true });
  window.addEventListener("touchstart", cancelOnInput, {
    passive: true,
    once: true,
  });

  function step(timestamp) {
    if (startTime === null) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(1, elapsed / duration);
    const eased = easeOutQuint(progress);

    window.scrollTo(0, startY + distance * eased);

    if (progress < 1) {
      activeFrame = requestAnimationFrame(step);
    } else {
      activeFrame = 0;
      window.removeEventListener("wheel", cancelOnInput);
      window.removeEventListener("touchstart", cancelOnInput);
    }
  }

  activeFrame = requestAnimationFrame(step);
}
