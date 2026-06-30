import { useEffect } from 'react';
import { useGalaxyStore } from '../store/galaxyStore';

export function useKeyboardNavigation() {
  const nextDestination = useGalaxyStore((state) => state.nextDestination);
  const previousDestination = useGalaxyStore((state) => state.previousDestination);
  const selectProject = useGalaxyStore((state) => state.selectProject);
  const closeDestinationInfo = useGalaxyStore((state) => state.closeDestinationInfo);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
        event.preventDefault();
        nextDestination();
      }

      if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
        event.preventDefault();
        previousDestination();
      }

      if (event.key === 'Escape') {
        selectProject(null);
        closeDestinationInfo();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [closeDestinationInfo, nextDestination, previousDestination, selectProject]);
}

export function useWheelNavigation() {
  const nextDestination = useGalaxyStore((state) => state.nextDestination);
  const previousDestination = useGalaxyStore((state) => state.previousDestination);
  const closeDestinationInfo = useGalaxyStore((state) => state.closeDestinationInfo);

  useEffect(() => {
    let wheelAccumulator = 0;
    let lastWheelAt = 0;
    let lockedUntil = 0;

    const handleWheel = (event: WheelEvent) => {
      const now = Date.now();
      const target = event.target as HTMLElement | null;

      if (target?.closest('input, textarea, select, .project-modal')) {
        return;
      }

      event.preventDefault();

      const deltaScale = event.deltaMode === 1 ? 18 : event.deltaMode === 2 ? window.innerHeight : 1;
      const normalizedDelta = event.deltaY * deltaScale;

      if (Math.abs(normalizedDelta) < 4) {
        return;
      }

      if (now - lastWheelAt > 180) {
        wheelAccumulator = 0;
      }

      lastWheelAt = now;
      wheelAccumulator += normalizedDelta;

      if (now < lockedUntil || Math.abs(wheelAccumulator) < 42) {
        return;
      }

      closeDestinationInfo();

      if (wheelAccumulator > 0) {
        nextDestination();
      } else {
        previousDestination();
      }

      wheelAccumulator = 0;
      lockedUntil = now + 780;
    };

    window.addEventListener('wheel', handleWheel, { passive: false, capture: true });
    return () => window.removeEventListener('wheel', handleWheel, { capture: true });
  }, [closeDestinationInfo, nextDestination, previousDestination]);
}

export function useReducedMotionPreference() {
  const setReducedMotion = useGalaxyStore((state) => state.setReducedMotion);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(media.matches);

    const update = () => setReducedMotion(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, [setReducedMotion]);
}
