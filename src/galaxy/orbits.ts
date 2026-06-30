import * as THREE from 'three';
import { Destination, DestinationId, Vec3 } from '../data/portfolio';

const travelSpeed = 0.38;

const orbitSpeeds: Record<DestinationId, number> = {
  overview: 0,
  core: 0,
  ai: 0.14,
  cloud: 0.108,
  software: 0.088,
  analytics: 0.071,
  research: 0.058,
  resume: 0.047,
  launch: 0.039,
};

const orbitPhases: Record<DestinationId, number> = {
  overview: 0,
  core: 0,
  ai: 0.08,
  cloud: 0.58,
  software: 1.1,
  analytics: 1.68,
  research: 2.2,
  resume: 2.72,
  launch: 3.22,
};

export function getSunPosition(elapsedTime: number) {
  return new THREE.Vector3(elapsedTime * travelSpeed, 0, 0);
}

export function getOrbitalPosition(destination: Destination, elapsedTime: number) {
  if (destination.id === 'overview' || destination.id === 'core') {
    return getSunPosition(elapsedTime);
  }

  return getHelixPosition(destination.position, destination.id, elapsedTime);
}

export function getOrbitalLookAt(destination: Destination, elapsedTime: number) {
  if (destination.id === 'overview' || destination.id === 'core') {
    return getSunPosition(elapsedTime).add(new THREE.Vector3(...destination.lookAt));
  }

  return getOrbitalPosition(destination, elapsedTime);
}

export function getOrbitalCamera(destination: Destination, elapsedTime: number) {
  if (destination.id === 'overview' || destination.id === 'core') {
    return getSunPosition(elapsedTime).add(new THREE.Vector3(...destination.camera));
  }

  const planetPosition = getOrbitalPosition(destination, elapsedTime);

  return planetPosition
    .clone()
    .add(new THREE.Vector3(-1.1, 0.85 + destination.radius * 0.28, 2.65 + destination.radius * 0.45));
}

function getHelixPosition(vector: Vec3, id: DestinationId, elapsedTime: number) {
  const angle = (orbitSpeeds[id] ?? 0) * elapsedTime + (orbitPhases[id] ?? 0);
  const source = new THREE.Vector3(...vector);
  const sun = getSunPosition(elapsedTime);
  const radius = Math.max(1.2, Math.abs(source.x));
  const travelLag = radius * 1.45;

  return new THREE.Vector3(
    sun.x - travelLag,
    Math.sin(angle) * radius * 0.42,
    Math.cos(angle) * radius,
  );
}
