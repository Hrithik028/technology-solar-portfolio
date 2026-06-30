import { useCursor } from '@react-three/drei';
import { ThreeEvent, useFrame } from '@react-three/fiber';
import { useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Destination } from '../data/portfolio';
import { getSunPosition } from './orbits';
import { useGalaxyStore } from '../store/galaxyStore';
import { createPlanetTexture } from '../planets/planetTextures';

export function CoreStar({ destination }: { destination: Destination }) {
  const root = useRef<THREE.Group>(null);
  const starSurface = useRef<THREE.Group>(null);
  const openDestinationInfo = useGalaxyStore((state) => state.openDestinationInfo);
  const [hovered, setHovered] = useState(false);
  const texture = useMemo(() => createPlanetTexture(destination), [destination]);
  useCursor(hovered);

  useFrame(({ clock }) => {
    if (root.current) {
      root.current.position.copy(getSunPosition(clock.elapsedTime));
    }

    if (starSurface.current) {
      starSurface.current.rotation.y = clock.elapsedTime * 0.18;
      starSurface.current.rotation.z = Math.sin(clock.elapsedTime * 0.22) * 0.05;
    }
  });

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    openDestinationInfo('core');
  };

  return (
    <group
      ref={root}
      position={destination.position}
      onClick={handleClick}
      onPointerOver={(event) => {
        event.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      <pointLight color="#ffdd8a" intensity={75} distance={22} />
      <mesh onClick={handleClick}>
        <sphereGeometry args={[destination.radius * 1.9, 40, 40]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      <group ref={starSurface}>
        <mesh>
          <sphereGeometry args={[destination.radius, 96, 96]} />
          <meshBasicMaterial color={destination.color} map={texture ?? undefined} />
        </mesh>
        <mesh scale={1.18}>
          <sphereGeometry args={[destination.radius, 96, 96]} />
          <meshBasicMaterial color="#ff7a18" transparent opacity={0.24} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
        <mesh scale={1.42}>
          <sphereGeometry args={[destination.radius, 96, 96]} />
          <meshBasicMaterial color="#ff3d00" transparent opacity={0.075} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      </group>
    </group>
  );
}
