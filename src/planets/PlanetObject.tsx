import { useCursor } from '@react-three/drei';
import { ThreeEvent, useFrame, useThree } from '@react-three/fiber';
import { ReactNode, RefObject, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Destination } from '../data/portfolio';
import { getOrbitalPosition } from '../galaxy/orbits';
import { useGalaxyStore } from '../store/galaxyStore';
import { createPlanetTexture } from './planetTextures';
import { PlanetNameText, SurfaceChip, surfacePositions } from './SurfaceText';

interface PlanetObjectProps {
  destination: Destination;
  children?: ReactNode;
}

export function PlanetObject({ destination, children }: PlanetObjectProps) {
  const orbitGroup = useRef<THREE.Group>(null);
  const planetGroup = useRef<THREE.Group>(null);
  const moonGroup = useRef<THREE.Group>(null);
  const annotationGroup = useRef<THREE.Group>(null);
  const { camera } = useThree();
  const openDestinationInfo = useGalaxyStore((state) => state.openDestinationInfo);
  const currentDestination = useGalaxyStore((state) => state.currentDestination);
  const reducedMotion = useGalaxyStore((state) => state.reducedMotion);
  const [hovered, setHovered] = useState(false);
  const texture = useMemo(() => createPlanetTexture(destination), [destination]);
  const chipPositions = useMemo(() => surfacePositions(Math.min(destination.tags.length, 3)), [destination.tags.length]);
  useCursor(hovered);

  const isActive = currentDestination === destination.id;
  const focusedPlanet = currentDestination !== 'overview' && currentDestination !== 'core';

  if (focusedPlanet && !isActive) {
    return null;
  }

  useFrame(({ clock }) => {
    if (orbitGroup.current) {
      orbitGroup.current.position.copy(getOrbitalPosition(destination, clock.elapsedTime));
    }

    if (planetGroup.current) {
      const rotationSpeed = reducedMotion ? 0.035 : 0.12;
      planetGroup.current.rotation.y = clock.elapsedTime * rotationSpeed;
    }

    if (moonGroup.current) {
      moonGroup.current.rotation.y = clock.elapsedTime * (reducedMotion ? 0.08 : 0.32);
      moonGroup.current.rotation.z = Math.sin(clock.elapsedTime * 0.16) * 0.08;
    }

    if (annotationGroup.current && orbitGroup.current && isActive) {
      const viewDirection = camera.position.clone().sub(orbitGroup.current.position).normalize();
      annotationGroup.current.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), viewDirection);
    }
  });

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    openDestinationInfo(destination.id);
  };

  return (
    <group ref={orbitGroup} position={destination.position} scale={isActive ? 1.08 : hovered ? 1.04 : 1}>
      <group
        onClick={handleClick}
        onPointerOver={(event) => {
          event.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
      >
        <mesh onClick={handleClick}>
          <sphereGeometry args={[destination.radius * 1.65, 32, 32]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
        <group ref={planetGroup}>
          <mesh>
            <sphereGeometry args={[destination.radius, 72, 72]} />
            <meshStandardMaterial
              color="#ffffff"
              map={texture ?? undefined}
              emissive="#050505"
              emissiveIntensity={isActive ? 0.026 : 0.012}
              roughness={0.94}
              metalness={0.02}
            />
          </mesh>
          <PlanetSignature destination={destination} active={isActive} />
        </group>
        {isActive && <Moonlets refGroup={moonGroup} destination={destination} />}
        {isActive && (
          <group ref={annotationGroup}>
            <PlanetNameText text={destination.label} radius={destination.radius} />
            {destination.tags.slice(0, 3).map((tag, index) => (
              <SurfaceChip key={tag} text={tag} radius={destination.radius} position={chipPositions[index]} />
            ))}
            {children}
          </group>
        )}
      </group>
    </group>
  );
}

function Moonlets({ destination, refGroup }: { destination: Destination; refGroup: RefObject<THREE.Group> }) {
  const count = getMoonCount(destination);
  const moonMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#d6d3c8',
        roughness: 0.98,
        metalness: 0,
        emissive: '#030303',
        emissiveIntensity: 0.018,
      }),
    [],
  );

  return (
    <group ref={refGroup} rotation={[0.22, 0, -0.18]}>
      {Array.from({ length: count }).map((_, index) => {
        const orbitRadius = destination.radius * (1.65 + index * 0.34);
        const moonRadius = destination.radius * (0.055 + index * 0.012);
        const angle = (index / count) * Math.PI * 2 + index * 0.74;
        const y = (index - (count - 1) / 2) * destination.radius * 0.12;
        return (
          <group key={`${destination.id}-moon-${index}`} rotation={[0, angle, 0]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[orbitRadius, Math.max(0.002, destination.radius * 0.003), 8, 96]} />
              <meshBasicMaterial color="#cbd5e1" transparent opacity={0.055} depthWrite={false} />
            </mesh>
            <mesh position={[orbitRadius, y, 0]} material={moonMaterial}>
              <sphereGeometry args={[moonRadius, 18, 18]} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function getMoonCount(destination: Destination) {
  if (destination.id === 'cloud' || destination.id === 'resume') {
    return 3;
  }

  if (destination.id === 'research') {
    return 1;
  }

  return 2;
}

function PlanetSignature({ destination, active }: { destination: Destination; active: boolean }) {
  if (destination.planetStyle === 'uranus') {
    return (
      <>
        <mesh rotation={[Math.PI / 2.35, 0.08, -0.36]}>
          <torusGeometry args={[destination.radius * 1.46, 0.012, 12, 160]} />
          <meshStandardMaterial color="#9beaf5" emissive="#38bdf8" emissiveIntensity={0.28} transparent opacity={0.52} />
        </mesh>
        <mesh rotation={[Math.PI / 2.35, 0.08, -0.36]}>
          <torusGeometry args={[destination.radius * 1.76, 0.008, 12, 160]} />
          <meshStandardMaterial color="#d9ffff" emissive="#38bdf8" emissiveIntensity={0.18} transparent opacity={0.3} />
        </mesh>
      </>
    );
  }

  if (destination.id === 'resume') {
    return (
      <>
        <mesh rotation={[Math.PI / 2.15, 0.02, 0.12]}>
          <torusGeometry args={[destination.radius * 1.72, 0.052, 18, 180]} />
          <meshStandardMaterial color="#e8d8a8" emissive="#c4a66a" emissiveIntensity={0.18} transparent opacity={0.88} />
        </mesh>
        <mesh rotation={[Math.PI / 2.15, 0.02, 0.12]}>
          <torusGeometry args={[destination.radius * 2.15, 0.028, 18, 180]} />
          <meshStandardMaterial color="#f5e6bd" emissive="#c4a66a" emissiveIntensity={0.12} transparent opacity={0.62} />
        </mesh>
      </>
    );
  }

  if (active) {
    return (
      <mesh scale={1.03}>
        <sphereGeometry args={[destination.radius, 72, 72]} />
        <meshBasicMaterial color={destination.accent} transparent opacity={0.035} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    );
  }

  return null;
}
