import { useRef, useMemo } from 'react';
import * as THREE from 'three';

export function Terrain({ size = 200 }) {
  const meshRef = useRef();

  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(size, size, 128, 128);
    const positions = geo.attributes.position.array;
    
    for (let i = 0; i < positions.length; i += 3) {
      const x = positions[i];
      const z = positions[i + 1];
      
      const distFromCenter = Math.sqrt(x * x + z * z);
      const roadWidth = 8;
      const isRoad = 
        (Math.abs(x) < roadWidth && Math.abs(z) < size / 2) ||
        (Math.abs(z) < roadWidth && Math.abs(x) < size / 2) ||
        (Math.abs(x - 40) < roadWidth && Math.abs(z) < size / 2) ||
        (Math.abs(x + 40) < roadWidth && Math.abs(z) < size / 2) ||
        (Math.abs(z - 40) < roadWidth && Math.abs(x) < size / 2) ||
        (Math.abs(z + 40) < roadWidth && Math.abs(x) < size / 2);

      if (!isRoad) {
        const noise = Math.sin(x * 0.05) * Math.cos(z * 0.05) * 0.5;
        positions[i + 2] = noise;
      }
    }
    
    geo.computeVertexNormals();
    return geo;
  }, [size]);

  return (
    <mesh 
      ref={meshRef} 
      rotation={[-Math.PI / 2, 0, 0]} 
      position={[0, 0, 0]}
      receiveShadow
    >
      <primitive object={geometry} attach="geometry" />
      <meshStandardMaterial 
        color="#1a472a"
        roughness={0.9}
        metalness={0.1}
      />
    </mesh>
  );
}

export function Roads() {
  const roadMaterial = useMemo(() => (
    <meshStandardMaterial 
      color="#2a2a2a" 
      roughness={0.8}
      metalness={0.2}
    />
  ), []);

  const roads = [
    { pos: [0, 0.02, 0], size: [12, 200] },
    { pos: [0, 0.02, 0], size: [200, 12], rotation: true },
    { pos: [50, 0.02, 0], size: [12, 200] },
    { pos: [-50, 0.02, 0], size: [12, 200] },
    { pos: [0, 0.02, 50], size: [200, 12], rotation: true },
    { pos: [0, 0.02, -50], size: [200, 12], rotation: true },
  ];

  return (
    <group>
      {roads.map((road, i) => (
        <mesh 
          key={i} 
          position={road.pos} 
          rotation={[-Math.PI / 2, 0, 0]}
          receiveShadow
        >
          <planeGeometry args={road.size} />
          {roadMaterial}
        </mesh>
      ))}
      
      <RoadMarkings />
    </group>
  );
}

function RoadMarkings() {
  const markings = [];
  
  for (let i = -90; i <= 90; i += 10) {
    markings.push(
      <mesh key={`h${i}`} position={[i, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4, 0.3]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    );
    markings.push(
      <mesh key={`v${i}`} position={[0, 0.03, i]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.3, 4]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    );
  }

  return <group>{markings}</group>;
}

export function Sidewalks() {
  const sidewalks = [
    { pos: [8, 0.05, 0], size: [3, 180] },
    { pos: [-8, 0.05, 0], size: [3, 180] },
    { pos: [0, 0.05, 8], size: [180, 3] },
    { pos: [0, 0.05, -8], size: [180, 3] },
  ];

  return (
    <group>
      {sidewalks.map((sw, i) => (
        <mesh 
          key={i} 
          position={sw.pos} 
          rotation={[-Math.PI / 2, 0, 0]}
          receiveShadow
        >
          <planeGeometry args={sw.size} />
          <meshStandardMaterial color="#4a4a4a" roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
}
