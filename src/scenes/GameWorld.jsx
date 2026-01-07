import { useState, useCallback, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { PointerLockControls } from '@react-three/drei';
import { Terrain, Roads, Sidewalks } from '../world/Terrain';
import { Tree, DeciduousTree, Park, Lake, StreetLamp, Bench } from '../world/Environment';
import { DynamicSky, Clouds, Lighting } from '../world/Sky';
import { House, School, Hospital, Cafe, Office, Mall, University } from '../world/Buildings';
import { FirstPersonController } from '../characters/FirstPersonController';
import { NPCHumanoid } from '../characters/HumanoidCharacter';

const BUILDING_DATA = [
  { id: 'HOME', component: House, position: [25, 0, 25], rotation: [0, -Math.PI / 4, 0], interactionRadius: 15 },
  { id: 'SCHOOL', component: School, position: [-40, 0, -30], rotation: [0, Math.PI / 6, 0], interactionRadius: 25 },
  { id: 'UNIVERSITY', component: University, position: [-40, 0, 40], rotation: [0, Math.PI / 4, 0], interactionRadius: 25 },
  { id: 'HOSPITAL', component: Hospital, position: [50, 0, -40], rotation: [0, -Math.PI / 3, 0], interactionRadius: 20 },
  { id: 'CAFE', component: Cafe, position: [-25, 0, 15], rotation: [0, Math.PI / 2, 0], interactionRadius: 12 },
  { id: 'WORKPLACE', component: Office, position: [45, 0, -10], rotation: [0, -Math.PI / 2, 0], interactionRadius: 20 },
  { id: 'ENTERTAINMENT', component: Mall, position: [-50, 0, -60], rotation: [0, 0, 0], interactionRadius: 25 },
];

function LoadingFallback() {
  return (
    <mesh position={[0, 1, 0]}>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color="#8b5cf6" />
    </mesh>
  );
}

export default function GameWorld({ 
  onLocationChange, 
  onNearBuilding,
  timeOfDay = 12,
  gender = 'MALE'
}) {
  const [playerPosition, setPlayerPosition] = useState([0, 0, 10]);

  const handlePositionChange = useCallback((pos) => {
    setPlayerPosition(pos);
  }, []);

  const handleNearBuilding = useCallback((building) => {
    if (building && onNearBuilding) {
      onNearBuilding(building);
    } else if (onNearBuilding) {
      onNearBuilding(null);
    }
    if (building && onLocationChange) {
      onLocationChange(building.id);
    }
  }, [onNearBuilding, onLocationChange]);

  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 10, 20], fov: 60 }}
        shadows
        gl={{ antialias: true }}
        dpr={[1, 2]}
      >
        <Suspense fallback={<LoadingFallback />}>
          <DynamicSky timeOfDay={timeOfDay} />
          <Clouds count={12} />
          <Lighting timeOfDay={timeOfDay} />

          <Terrain size={200} />
          <Roads />
          <Sidewalks />

          {BUILDING_DATA.map((building) => {
            const BuildingComponent = building.component;
            return (
              <BuildingComponent
                key={building.id}
                position={building.position}
                rotation={building.rotation}
              />
            );
          })}

          <Park position={[0, 0, -35]} />
          <Lake position={[60, 0, 50]} size={[25, 20]} />

          <TreesScatter />
          <StreetLamps />
          <Benches />
          <NPCs />

          <FirstPersonController
            initialPosition={[0, 0, 10]}
            onPositionChange={handlePositionChange}
            onNearBuilding={handleNearBuilding}
            buildings={BUILDING_DATA}
            gender={gender}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

const TREE_DATA = [
  { pos: [15, 0, -20], type: 'pine', scale: 0.9 },
  { pos: [-15, 0, -25], type: 'deciduous', scale: 1.0 },
  { pos: [30, 0, 40], type: 'pine', scale: 0.85 },
  { pos: [-35, 0, 55], type: 'deciduous', scale: 1.1 },
  { pos: [70, 0, 20], type: 'pine', scale: 0.95 },
  { pos: [-70, 0, -30], type: 'deciduous', scale: 0.9 },
  { pos: [55, 0, 70], type: 'pine', scale: 1.0 },
  { pos: [-60, 0, 70], type: 'deciduous', scale: 0.85 },
  { pos: [80, 0, -60], type: 'pine', scale: 0.9 },
  { pos: [-80, 0, 40], type: 'deciduous', scale: 1.05 },
  { pos: [20, 0, 70], type: 'pine', scale: 0.8 },
  { pos: [-20, 0, -70], type: 'deciduous', scale: 0.95 },
  { pos: [65, 0, -20], type: 'pine', scale: 1.0 },
  { pos: [-65, 0, 20], type: 'deciduous', scale: 0.9 },
  { pos: [40, 0, 60], type: 'pine', scale: 0.85 },
  { pos: [-45, 0, -50], type: 'deciduous', scale: 1.0 },
];

function TreesScatter() {
  return (
    <group>
      {TREE_DATA.map((tree, i) => (
        tree.type === 'pine' ? 
          <Tree key={i} position={tree.pos} scale={tree.scale} /> :
          <DeciduousTree key={i} position={tree.pos} scale={tree.scale} />
      ))}
    </group>
  );
}

function StreetLamps() {
  const lampPositions = [
    [10, 0, 0], [-10, 0, 0], [10, 0, 30], [-10, 0, 30],
    [10, 0, -30], [-10, 0, -30], [30, 0, 10], [30, 0, -10],
    [-30, 0, 10], [-30, 0, -10], [50, 0, 10], [-50, 0, 10],
  ];

  return (
    <group>
      {lampPositions.map((pos, i) => (
        <StreetLamp key={i} position={pos} />
      ))}
    </group>
  );
}

function Benches() {
  const benchPositions = [
    { pos: [12, 0, 5], rot: [0, Math.PI / 2, 0] },
    { pos: [-12, 0, 5], rot: [0, -Math.PI / 2, 0] },
    { pos: [12, 0, -15], rot: [0, Math.PI / 2, 0] },
  ];

  return (
    <group>
      {benchPositions.map((bench, i) => (
        <Bench key={i} position={bench.pos} rotation={bench.rot} />
      ))}
    </group>
  );
}

const NPC_DATA = [
  { pos: [-18, 0, 20], rot: Math.PI / 4, variant: 0 },
  { pos: [35, 0, -25], rot: -Math.PI / 3, variant: 1 },
  { pos: [-35, 0, -20], rot: Math.PI / 2, variant: 2 },
  { pos: [20, 0, -5], rot: 0, variant: 3 },
];

function NPCs() {
  return (
    <group>
      {NPC_DATA.map((npc, i) => (
        <NPCHumanoid 
          key={i} 
          position={npc.pos} 
          rotation={npc.rot}
          variant={npc.variant}
        />
      ))}
    </group>
  );
}
