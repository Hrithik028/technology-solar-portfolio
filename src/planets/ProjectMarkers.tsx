import { useCursor } from '@react-three/drei';
import { ThreeEvent } from '@react-three/fiber';
import { useState } from 'react';
import { DestinationId, projects } from '../data/portfolio';
import { useGalaxyStore } from '../store/galaxyStore';
import { SurfaceChip } from './SurfaceText';

export function ProjectMarkers({
  destinationId,
  radius,
}: {
  destinationId: DestinationId;
  radius: number;
}) {
  const visibleProjects = projects.filter((project) => project.destination === destinationId);
  const selectProject = useGalaxyStore((state) => state.selectProject);

  return (
    <group>
      {visibleProjects.map((project, index) => {
        const x = visibleProjects.length === 1 ? 0 : -0.34 + (index % 2) * 0.68;
        const y = -0.38 - Math.floor(index / 2) * 0.2;
        const z = Math.sqrt(Math.max(0.18, 1 - x * x - y * y));
        return (
          <SurfaceProject
            key={project.id}
            title={project.title}
            radius={radius}
            position={[x, y, z]}
            onClick={(event) => {
              event.stopPropagation();
              selectProject(project.id);
            }}
          />
        );
      })}
    </group>
  );
}

function SurfaceProject({
  title,
  radius,
  position,
  onClick,
}: {
  title: string;
  radius: number;
  position: [number, number, number];
  onClick: (event: ThreeEvent<MouseEvent>) => void;
}) {
  const [hovered, setHovered] = useState(false);
  useCursor(hovered);

  return (
    <group
      onClick={onClick}
      onPointerOver={(event) => {
        event.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
      scale={hovered ? 1.12 : 1}
    >
      <SurfaceChip
        text={projectShortName(title)}
        radius={radius}
        position={position}
        color={hovered ? '#ffffff' : '#bfdbfe'}
        size={Math.max(0.06, radius * 0.072)}
      />
    </group>
  );
}

function projectShortName(title: string) {
  const replacements: Record<string, string> = {
    'RAG Knowledge Assistant': 'RAG',
    'Serverless Data Lake': 'Data Lake',
    'SaaS Workflow Dashboard': 'SaaS',
    'Revenue Analytics Dashboard': 'Revenue',
    'Forecasting Notebook': 'Forecast',
    'Automation Bot': 'Bot',
    'Realtime Collaboration API': 'Realtime',
  };

  return replacements[title] ?? title;
}
