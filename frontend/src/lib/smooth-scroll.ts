import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

// Lenis Smooth (select kiya gaya demo 1): smooth wheel scroll, jank nahi.
// Map ke upar wheel zoom ke liye hai, wahan Lenis prevent. Reduced motion
// pe smoothing band. Sirf Smooth + Reveal hain, extra effect koi nahi.
export function initSmoothScroll(): void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  new Lenis({
    autoRaf: true,
    lerp: 0.09,
    smoothWheel: true,
    respectReducedMotion: true,
    prevent: (node) =>
      node.closest('#map-container-box, #cmdk-modal, #deploy-modal, #rule-drawer, #origin-drawer') !== null,
  });
}
