import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Experience } from './Experience';

export function GalaxyCanvas() {
  return (
    <Canvas
      className="galaxy-canvas"
      camera={{ position: [0, 20, 22], fov: 48, near: 0.1, far: 120 }}
      dpr={[1, 1.75]}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      }}
    >
      <color attach="background" args={['#02030a']} />
      <fog attach="fog" args={['#02030a', 12, 48]} />
      <Suspense fallback={null}>
        <Experience />
      </Suspense>
    </Canvas>
  );
}
