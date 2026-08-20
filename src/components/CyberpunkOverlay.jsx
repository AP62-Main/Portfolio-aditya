import { usePrefersReducedMotion } from '../hooks/useMediaQuery';

export default function CyberpunkOverlay() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div className={`cyber-overlay ${reducedMotion ? 'cyber-overlay--reduced' : ''}`} aria-hidden="true">
      <div className="cyber-overlay__scanlines" />
      <div className="cyber-overlay__grain" />
      <div className="cyber-overlay__grid" />
      {!reducedMotion && <div className="cyber-overlay__sweep" />}
    </div>
  );
}
