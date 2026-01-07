import * as THREE from 'three';

const TREE_TRUNK_MATERIAL = { color: "#4a3728", roughness: 0.95, metalness: 0 };
const TREE_LEAVES_DARK = { color: "#2d5a27", roughness: 0.9, metalness: 0 };
const TREE_LEAVES_MID = { color: "#3a7a34", roughness: 0.9, metalness: 0 };
const TREE_LEAVES_LIGHT = { color: "#4a9a44", roughness: 0.9, metalness: 0 };
const DECIDUOUS_TRUNK = { color: "#5c4033", roughness: 0.95, metalness: 0 };
const DECIDUOUS_LEAVES = { color: "#228b22", roughness: 0.9, metalness: 0 };

export function Tree({ position, scale = 1 }) {
  return (
    <group position={position} scale={[scale, scale, scale]}>
      <mesh position={[0, 2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.3, 0.5, 4, 6]} />
        <meshStandardMaterial {...TREE_TRUNK_MATERIAL} />
      </mesh>
      
      <mesh position={[0, 5, 0]} castShadow>
        <coneGeometry args={[2.5, 4, 6]} />
        <meshStandardMaterial {...TREE_LEAVES_DARK} />
      </mesh>
      <mesh position={[0, 7, 0]} castShadow>
        <coneGeometry args={[2, 3, 6]} />
        <meshStandardMaterial {...TREE_LEAVES_MID} />
      </mesh>
      <mesh position={[0, 8.5, 0]} castShadow>
        <coneGeometry args={[1.2, 2, 6]} />
        <meshStandardMaterial {...TREE_LEAVES_LIGHT} />
      </mesh>
    </group>
  );
}

export function DeciduousTree({ position, scale = 1 }) {
  return (
    <group position={position} scale={[scale, scale, scale]}>
      <mesh position={[0, 3, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.4, 0.6, 6, 6]} />
        <meshStandardMaterial {...DECIDUOUS_TRUNK} />
      </mesh>
      
      <mesh position={[0, 7, 0]} castShadow>
        <sphereGeometry args={[3, 12, 12]} />
        <meshStandardMaterial {...DECIDUOUS_LEAVES} />
      </mesh>
      <mesh position={[1.5, 6, 1]} castShadow>
        <sphereGeometry args={[2, 10, 10]} />
        <meshStandardMaterial color="#2e8b2e" roughness={0.9} metalness={0} />
      </mesh>
      <mesh position={[-1.5, 6.5, -0.5]} castShadow>
        <sphereGeometry args={[2.2, 10, 10]} />
        <meshStandardMaterial color="#1e7b1e" roughness={0.9} metalness={0} />
      </mesh>
    </group>
  );
}

const GRASS_POSITIONS = [
  { x: 0.8, z: 0.3, h: 0.4, r: 0.5 },
  { x: -0.5, z: 0.7, h: 0.35, r: 1.2 },
  { x: 0.2, z: -0.6, h: 0.45, r: 0.8 },
  { x: -0.9, z: -0.2, h: 0.38, r: 2.1 },
  { x: 0.6, z: 0.9, h: 0.42, r: 1.5 },
];

export function GrassPatch({ position }) {
  return (
    <group position={position}>
      {GRASS_POSITIONS.map((blade, i) => (
        <mesh 
          key={i} 
          position={[blade.x * 3, blade.h / 2, blade.z * 3]}
          rotation={[0, blade.r, 0]}
        >
          <boxGeometry args={[0.05, blade.h, 0.02]} />
          <meshStandardMaterial color="#3a8a34" roughness={0.9} metalness={0} />
        </mesh>
      ))}
    </group>
  );
}

export function Lake({ position = [0, 0, 0], size = [30, 20] }) {
  return (
    <group position={position}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.3, 0]} receiveShadow>
        <circleGeometry args={[size[0] / 2, 24]} />
        <meshStandardMaterial 
          color="#1a5f7a"
          transparent
          opacity={0.85}
          roughness={0.3}
          metalness={0.1}
        />
      </mesh>
      
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
        <circleGeometry args={[size[0] / 2 + 2, 24]} />
        <meshStandardMaterial color="#8b7355" roughness={0.95} metalness={0} />
      </mesh>
    </group>
  );
}

export function Fountain({ position = [0, 0, 0] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.5, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[4, 5, 1, 12]} />
        <meshStandardMaterial color="#707070" roughness={0.8} metalness={0} />
      </mesh>
      
      <mesh position={[0, 0.2, 0]} receiveShadow>
        <cylinderGeometry args={[3.5, 3.5, 0.5, 12]} />
        <meshStandardMaterial 
          color="#2a6fdf"
          transparent
          opacity={0.75}
          roughness={0.2}
          metalness={0}
        />
      </mesh>
      
      <mesh position={[0, 1.5, 0]} castShadow>
        <cylinderGeometry args={[0.5, 0.5, 2, 8]} />
        <meshStandardMaterial color="#606060" roughness={0.7} metalness={0} />
      </mesh>
      
      <mesh position={[0, 2.5, 0]}>
        <sphereGeometry args={[0.3, 8, 8]} />
        <meshStandardMaterial 
          color="#4a9fff"
          transparent
          opacity={0.7}
          roughness={0.1}
          metalness={0}
        />
      </mesh>
    </group>
  );
}

export function StreetLamp({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 2.5, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.15, 5, 6]} />
        <meshStandardMaterial color="#333333" metalness={0.2} roughness={0.7} />
      </mesh>
      
      <mesh position={[0, 5.2, 0]}>
        <sphereGeometry args={[0.4, 8, 8]} />
        <meshStandardMaterial 
          color="#ffffcc"
          emissive="#ffeeaa"
          emissiveIntensity={0.3}
          roughness={0.5}
          metalness={0}
        />
      </mesh>
    </group>
  );
}

export function Bench({ position, rotation = [0, 0, 0] }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 0.4, 0]} castShadow receiveShadow>
        <boxGeometry args={[2, 0.1, 0.5]} />
        <meshStandardMaterial color="#8b4513" roughness={0.9} metalness={0} />
      </mesh>
      
      <mesh position={[0, 0.7, -0.2]} rotation={[0.2, 0, 0]} castShadow>
        <boxGeometry args={[2, 0.5, 0.1]} />
        <meshStandardMaterial color="#8b4513" roughness={0.9} metalness={0} />
      </mesh>
      
      <mesh position={[-0.8, 0.2, 0]} castShadow>
        <boxGeometry args={[0.1, 0.4, 0.5]} />
        <meshStandardMaterial color="#333333" metalness={0.1} roughness={0.8} />
      </mesh>
      <mesh position={[0.8, 0.2, 0]} castShadow>
        <boxGeometry args={[0.1, 0.4, 0.5]} />
        <meshStandardMaterial color="#333333" metalness={0.1} roughness={0.8} />
      </mesh>
    </group>
  );
}

export function Park({ position = [0, 0, 0] }) {
  return (
    <group position={position}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
        <circleGeometry args={[25, 32]} />
        <meshStandardMaterial color="#2d5a27" roughness={0.9} />
      </mesh>
      
      <Fountain position={[0, 0, 0]} />
      
      <DeciduousTree position={[10, 0, 10]} scale={0.8} />
      <DeciduousTree position={[-10, 0, 10]} scale={1} />
      <DeciduousTree position={[10, 0, -10]} scale={0.9} />
      <DeciduousTree position={[-10, 0, -10]} scale={1.1} />
      <Tree position={[15, 0, 0]} scale={0.7} />
      <Tree position={[-15, 0, 0]} scale={0.8} />
      
      <Bench position={[5, 0, 8]} rotation={[0, Math.PI / 4, 0]} />
      <Bench position={[-5, 0, 8]} rotation={[0, -Math.PI / 4, 0]} />
      <Bench position={[0, 0, -10]} rotation={[0, Math.PI, 0]} />
      
      <GrassPatch position={[7, 0, -5]} count={30} radius={3} />
      <GrassPatch position={[-7, 0, -5]} count={30} radius={3} />
      <GrassPatch position={[0, 0, 12]} count={40} radius={4} />
    </group>
  );
}
