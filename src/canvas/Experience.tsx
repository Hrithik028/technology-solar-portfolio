import { EffectComposer, Bloom, DepthOfField, Vignette } from '@react-three/postprocessing';
import { AdaptiveDpr, PerformanceMonitor, Preload } from '@react-three/drei';
import { useState } from 'react';
import { destinations } from '../data/portfolio';
import { useGalaxyStore } from '../store/galaxyStore';
import { CameraRig } from '../galaxy/CameraRig';
import { CoreStar } from '../galaxy/CoreStar';
import { GalaxyDust } from '../galaxy/GalaxyDust';
import { OrbitPath } from '../galaxy/OrbitPath';
import { PlanetObject } from '../planets/PlanetObject';
import { ProjectMarkers } from '../planets/ProjectMarkers';

export function Experience() {
  const reducedMotion = useGalaxyStore((state) => state.reducedMotion);
  const currentDestination = useGalaxyStore((state) => state.currentDestination);
  const [degraded, setDegraded] = useState(false);
  const particleBudget = degraded || reducedMotion ? 850 : 1800;
  const focusedDestination =
    currentDestination !== 'overview' && currentDestination !== 'core' ? currentDestination : null;
  const visibleDestinations = destinations.filter(
    (destination) =>
      destination.id !== 'overview' &&
      destination.id !== 'core' &&
      (!focusedDestination || destination.id === focusedDestination),
  );

  return (
    <>
      <PerformanceMonitor onDecline={() => setDegraded(true)} onIncline={() => setDegraded(false)} />
      <AdaptiveDpr pixelated />
      <CameraRig />
      <ambientLight intensity={0.45} />
      <pointLight position={[0, 0, 0]} color="#ffdd8a" intensity={65} distance={28} />
      <pointLight position={[-9, 5, -4]} color="#8b5cf6" intensity={16} distance={18} />
      <pointLight position={[8, 4, 2]} color="#38bdf8" intensity={12} distance={18} />
      <GalaxyDust key={particleBudget} count={particleBudget} />
      {visibleDestinations.map((destination) => (
        <OrbitPath key={destination.id} destination={destination} />
      ))}
      <CoreStar destination={destinations.find((destination) => destination.id === 'core') ?? destinations[1]} />
      {visibleDestinations.map((destination) => (
        <PlanetObject key={destination.id} destination={destination}>
          <ProjectMarkers destinationId={destination.id} radius={destination.radius} />
        </PlanetObject>
      ))}
      {!degraded && !reducedMotion && (
        <EffectComposer multisampling={0}>
          <Bloom luminanceThreshold={0.15} luminanceSmoothing={0.65} intensity={1.05} radius={0.82} />
          <DepthOfField focusDistance={0.018} focalLength={0.038} bokehScale={1.75} />
          <Vignette eskil={false} offset={0.18} darkness={0.72} />
        </EffectComposer>
      )}
      <Preload all />
    </>
  );
}
