import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Lenis Reveal (select kiya gaya demo 6): fold ke neeche wale section
// scroll pe fade slide se aayen. First screen wale load animation se aate
// hain, unhe reveal nahi lagta.
export function useScrollReveal(): void {
  const { pathname } = useLocation();
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('#root main > section, #root main > div'),
    ).filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.85);
    if (!sections.length) return;
    sections.forEach((el) => el.classList.add('edgex-reveal'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);
}
