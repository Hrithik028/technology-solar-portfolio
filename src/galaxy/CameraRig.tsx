import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import * as THREE from 'three';
import { destinations } from '../data/portfolio';
import { useGalaxyStore } from '../store/galaxyStore';
import { getOrbitalCamera, getOrbitalLookAt } from './orbits';

const introStart = new THREE.Vector3(0, 20, 22);
const introLook = new THREE.Vector3(0, 0, 0);

export function CameraRig() {
  const { camera } = useThree();
  const currentDestination = useGalaxyStore((state) => state.currentDestination);
  const reducedMotion = useGalaxyStore((state) => state.reducedMotion);
  const introSkipped = useGalaxyStore((state) => state.introSkipped);
  const completeIntro = useGalaxyStore((state) => state.completeIntro);
  const lookTarget = useRef(new THREE.Vector3());
  const easedIntro = useMemo(() => gsap.parseEase('power3.inOut'), []);

  useFrame(({ clock }, delta) => {
    const destination = destinations.find((item) => item.id === currentDestination) ?? destinations[0];
    const targetPosition = getOrbitalCamera(destination, clock.elapsedTime);
    const targetLook = getOrbitalLookAt(destination, clock.elapsedTime);

    if (!introSkipped && !reducedMotion) {
      const progress = Math.min(clock.elapsedTime / 5.2, 1);
      targetPosition.lerpVectors(introStart, targetPosition, easedIntro(progress));
      targetLook.lerpVectors(introLook, targetLook, easedIntro(progress));
      if (progress >= 1) {
        completeIntro();
      }
    }

    const breath = reducedMotion ? 0 : Math.sin(clock.elapsedTime * 0.7) * 0.065;
    targetPosition.y += breath;
    targetPosition.x += reducedMotion ? 0 : Math.sin(clock.elapsedTime * 0.25) * 0.045;

    const speed = reducedMotion ? 8 : 2.85;
    const alpha = 1 - Math.exp(-speed * delta);
    camera.position.lerp(targetPosition, alpha);
    lookTarget.current.lerp(targetLook, alpha * 1.2);
    camera.lookAt(lookTarget.current);
  });

  return null;
}
