export function initOpening(): void {
  const section = document.getElementById('opening');
  if (!section || !('IntersectionObserver' in window)) return;

  new IntersectionObserver((entries) => {
    entries.forEach((entry) => section.classList.toggle('is-paused', !entry.isIntersecting));
  }).observe(section);
}
