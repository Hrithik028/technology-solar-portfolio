import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Destination } from '../data/portfolio';
import { getOrbitalPosition } from './orbits';

export function OrbitPath({ destination }: { destination: Destination }) {
  const trail = useRef<THREE.Line>(null);
  const pointCount = 180;
  const orbit = useMemo(() => {
    const positions = new Float32Array(pointCount * 3);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const material = new THREE.LineBasicMaterial({
      color: '#3b82f6',
      transparent: true,
      opacity: 0.36,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    return new THREE.Line(geometry, material);
  }, [destination.accent]);

  useFrame(({ clock }) => {
    const attribute = orbit.geometry.getAttribute('position') as THREE.BufferAttribute;
    for (let index = 0; index < pointCount; index += 1) {
      const pastTime = clock.elapsedTime - (pointCount - index) * 0.34;
      const point = getOrbitalPosition(destination, pastTime);
      attribute.setXYZ(index, point.x, point.y, point.z);
    }
    attribute.needsUpdate = true;
    orbit.geometry.computeBoundingSphere();
  });

  return <primitive ref={trail} object={orbit} />;
}
