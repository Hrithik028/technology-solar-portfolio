import { Text } from '@react-three/drei';
import { ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';

interface SurfaceTextProps {
  text: string;
  radius: number;
  position?: [number, number, number];
  size?: number;
  color?: string;
  onClick?: (event: ThreeEvent<MouseEvent>) => void;
}

export function PlanetNameText({ text, radius, color = '#f8fafc' }: SurfaceTextProps) {
  const size = Math.max(0.1, radius * 0.13);

  return (
    <SurfacePlate
      text={text}
      radius={radius}
      position={[0, 0.5, 1]}
      size={size}
      color={color}
      emphasis
    />
  );
}

export function SurfaceChip({
  text,
  radius,
  position = [0, 0, 1],
  size,
  color = '#e0f2fe',
  onClick,
}: SurfaceTextProps) {
  const normalized = new THREE.Vector3(...position).normalize();
  const displayText = shorten(text);

  return (
    <group onClick={onClick}>
      <SurfacePlate
        text={displayText}
        radius={radius}
        position={[normalized.x, normalized.y, normalized.z]}
        size={(size ?? Math.max(0.06, radius * 0.075)) * 1.05}
        color={color}
      />
    </group>
  );
}

function SurfacePlate({
  text,
  radius,
  position,
  size,
  color,
  emphasis = false,
}: {
  text: string;
  radius: number;
  position: [number, number, number];
  size: number;
  color: string;
  emphasis?: boolean;
}) {
  const surfaceNormal = new THREE.Vector3(...position).normalize();
  const surfaceRadius = radius + (emphasis ? 0.2 : 0.16);
  const platePosition = surfaceNormal.multiplyScalar(surfaceRadius);
  const plateWidth = Math.min(radius * (emphasis ? 1.28 : 0.92), Math.max(size * (text.length * 0.54 + 1.6), radius * 0.28));
  const plateHeight = emphasis ? size * 1.95 : size * 1.55;
  const plateOpacity = emphasis ? 0.28 : 0.24;

  return (
    <group position={platePosition.toArray()}>
      <mesh renderOrder={18}>
        <planeGeometry args={[plateWidth, plateHeight]} />
        <meshBasicMaterial
          color="#020617"
          transparent
          opacity={plateOpacity}
          depthWrite={false}
          depthTest={false}
          side={THREE.DoubleSide}
        />
      </mesh>
      <Text
        position={[0, 0, 0.012]}
        fontSize={size}
        maxWidth={plateWidth * 0.84}
        anchorX="center"
        anchorY="middle"
        textAlign="center"
        color={color}
        outlineWidth={Math.max(0.004, size * (emphasis ? 0.1 : 0.075))}
        outlineColor="#020617"
        material-side={THREE.DoubleSide}
        material-depthTest={false}
        renderOrder={20}
        depthOffset={-2}
      >
        {text}
      </Text>
    </group>
  );
}

export function surfacePositions(count: number): [number, number, number][] {
  const positions: [number, number, number][] = [];
  const columns = Math.min(3, Math.max(1, count));
  const rows = Math.ceil(count / columns);

  for (let index = 0; index < count; index += 1) {
    const column = index % columns;
    const row = Math.floor(index / columns);
    const x = columns === 1 ? 0 : -0.42 + (column / (columns - 1)) * 0.84;
    const y = rows === 1 ? 0.03 : 0.06 - row * 0.22;
    const z = Math.sqrt(Math.max(0.18, 1 - x * x - y * y));
    positions.push([x, y, z]);
  }

  return positions;
}

function shorten(text: string) {
  const replacements: Record<string, string> = {
    'Machine Learning': 'ML',
    'AI Evaluation': 'AI Eval',
    'Model Testing': 'Testing',
    'Computer Vision': 'Vision',
    'REST APIs': 'APIs',
    'Data cleaning': 'Cleaning',
    'Resume Download': 'Resume',
  };

  return replacements[text] ?? text;
}
