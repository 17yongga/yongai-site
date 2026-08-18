// Lightweight, CSS-first motion for public YongAI pages.
// IntersectionObserver only activates one-shot states; transforms stay compositor-friendly.

export function initAnimations() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = window.matchMedia('(max-width: 640px)').matches;
  const revealElements = document.querySelectorAll<HTMLElement>('.reveal, [data-reveal]');
  const ambientElements = document.querySelectorAll<HTMLElement>('[data-animate]');
  const animationElements = [...new Set([...revealElements, ...ambientElements])];

  if (animationElements.length === 0) return;

  document.documentElement.classList.add('motion-ready');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    animationElements.forEach((element) => {
      element.classList.add('visible', 'is-visible');
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const element = entry.target as HTMLElement;
        element.classList.add('visible', 'is-visible');

        if (element.matches('.reveal, [data-reveal]')) {
          const delay = Number.parseFloat(
            getComputedStyle(element).getPropertyValue('--reveal-delay')
          ) || 0;

          element.animate(
            [
              { opacity: 0, translate: `0 ${isMobile ? 18 : 24}px` },
              { opacity: 0.72, offset: 0.62 },
              { opacity: 1, translate: '0 0' },
            ],
            {
              duration: isMobile ? 1080 : 980,
              delay: delay + (isMobile ? 60 : 0),
              easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
              fill: 'backwards',
            }
          );
        }

        observer.unobserve(element);
      });
    },
    { threshold: 0.04, rootMargin: '0px 0px -20px 0px' }
  );

  animationElements.forEach((element) => observer.observe(element));
}
