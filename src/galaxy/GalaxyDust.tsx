import { Points, PointMaterial, Stars } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

interface GalaxyDustProps {
  count: number;
}

export function GalaxyDust({ count }: GalaxyDustProps) {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const values = new Float32Array(count * 3);
    for (let index = 0; index < count; index += 1) {
      const radius = 4 + Math.random() * 18;
      const angle = Math.random() * Math.PI * 2;
      const arm = Math.sin(angle * 2.2) * 1.6;
      values[index * 3] = Math.cos(angle) * radius + arm;
      values[index * 3 + 1] = (Math.random() - 0.5) * 4.2;
      values[index * 3 + 2] = Math.sin(angle) * radius - arm;
    }
    return values;
  }, [count]);

  useFrame(({ clock }) => {
    if (points.current) {
      points.current.rotation.y = clock.elapsedTime * 0.012;
      points.current.rotation.z = Math.sin(clock.elapsedTime * 0.08) * 0.025;
    }
  });

  return (
    <>
      <Stars radius={42} depth={26} count={1400} factor={4} saturation={0.35} fade speed={0.35} />
      <Points ref={points} positions={positions} stride={3} frustumCulled>
        <PointMaterial
          transparent
          color="#8bd8ff"
          size={0.035}
          sizeAttenuation
          depthWrite={false}
          opacity={0.34}
        />
      </Points>
    </>
  );
}
