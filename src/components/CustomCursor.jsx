import { useEffect, useState } from 'react';
import { useIsMobile, usePrefersReducedMotion } from '../hooks/useMediaQuery';

export default function CustomCursor() {
  const isMobile = useIsMobile();
  const reducedMotion = usePrefersReducedMotion();
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isMobile || reducedMotion) return;

    const handleMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    const handleOver = (e) => {
      const target = e.target;
      if (
        target.closest('a, button, input, textarea, select, [role="button"], .project-card, .skill-tag')
      ) {
        setHovering(true);
      }
    };

    const handleOut = (e) => {
      const related = e.relatedTarget;
      if (
        !related ||
        !related.closest('a, button, input, textarea, select, [role="button"], .project-card, .skill-tag')
      ) {
        setHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);
    document.addEventListener('mouseover', handleOver);
    document.addEventListener('mouseout', handleOut);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
      document.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseout', handleOut);
    };
  }, [isMobile, reducedMotion, visible]);

  if (isMobile || reducedMotion) return null;

  return (
    <div
      className={`custom-cursor ${hovering ? 'custom-cursor--hover' : ''} ${visible ? 'custom-cursor--visible' : ''}`}
      style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
      aria-hidden="true"
    >
      <span className="custom-cursor__ring" />
      <span className="custom-cursor__dot" />
    </div>
  );
}
