import { Text } from '@react-three/drei';

const WALL_MATERIAL = { roughness: 0.85, metalness: 0 };
const ROOF_MATERIAL = { roughness: 0.9, metalness: 0 };
const WINDOW_MATERIAL = { color: "#a8c8d8", roughness: 0.7, metalness: 0.1, transparent: false };
const DOOR_MATERIAL = { color: "#4a3728", roughness: 0.8, metalness: 0 };
const CONCRETE_MATERIAL = { roughness: 0.9, metalness: 0 };

export function House({ position, rotation = [0, 0, 0], color = '#d4a574' }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 3, 0]} castShadow receiveShadow>
        <boxGeometry args={[10, 6, 8]} />
        <meshStandardMaterial color={color} roughness={0.8} />
      </mesh>
      
      <mesh position={[0, 7.5, 0]} castShadow>
        <coneGeometry args={[7, 4, 4]} />
        <meshStandardMaterial color="#8b4513" roughness={0.9} />
      </mesh>
      
      <mesh position={[3, 2, 4.01]} castShadow>
        <boxGeometry args={[2, 3, 0.1]} />
        <meshStandardMaterial color="#4a3728" roughness={0.7} />
      </mesh>
      <mesh position={[3, 2.5, 4.05]}>
        <sphereGeometry args={[0.15, 8, 8]} />
        <meshStandardMaterial color="#ffd700" metalness={0.8} />
      </mesh>
      
      <Window position={[-2, 4, 4.01]} />
      <Window position={[-2, 2, 4.01]} />
      <Window position={[0, 4, 4.01]} size={[1.5, 1.5]} />
      
      <mesh position={[-3, 0.3, 5]} castShadow>
        <boxGeometry args={[3, 0.6, 2]} />
        <meshStandardMaterial color="#2d5a27" roughness={0.9} />
      </mesh>
      
      <mesh position={[0, 0.1, 6]} receiveShadow>
        <boxGeometry args={[3, 0.1, 3]} />
        <meshStandardMaterial color="#808080" roughness={0.9} />
      </mesh>

      <BuildingLabel text="Home" position={[0, 11, 0]} />
    </group>
  );
}

export function School({ position, rotation = [0, 0, 0] }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 5, 0]} castShadow receiveShadow>
        <boxGeometry args={[25, 10, 15]} />
        <meshStandardMaterial color="#c9b896" roughness={0.7} />
      </mesh>
      
      <mesh position={[0, 11, 0]} castShadow>
        <boxGeometry args={[8, 4, 8]} />
        <meshStandardMaterial color="#c9b896" roughness={0.7} />
      </mesh>
      <mesh position={[0, 14, 0]} castShadow>
        <coneGeometry args={[5, 3, 4]} />
        <meshStandardMaterial color="#8b0000" roughness={0.8} />
      </mesh>
      
      <mesh position={[0, 3, 7.51]} castShadow>
        <boxGeometry args={[4, 6, 0.1]} />
        <meshStandardMaterial color="#4a3728" roughness={0.6} />
      </mesh>
      
      {[-8, -4, 4, 8].map((x, i) => (
        <Window key={i} position={[x, 7, 7.51]} size={[2, 2.5]} />
      ))}
      {[-8, -4, 4, 8].map((x, i) => (
        <Window key={`b${i}`} position={[x, 3, 7.51]} size={[2, 2.5]} />
      ))}
      
      <mesh position={[0, 0.1, 12]} receiveShadow>
        <boxGeometry args={[20, 0.1, 8]} />
        <meshStandardMaterial color="#2d5a27" roughness={0.9} />
      </mesh>
      
      <mesh position={[0, 0.5, 16]}>
        <cylinderGeometry args={[0.3, 0.3, 8, 8]} />
        <meshStandardMaterial color="#808080" metalness={0.5} />
      </mesh>

      <BuildingLabel text="School" position={[0, 18, 0]} />
    </group>
  );
}

export function Hospital({ position, rotation = [0, 0, 0] }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 7.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[20, 15, 12]} />
        <meshStandardMaterial color="#f5f5f5" roughness={0.5} />
      </mesh>
      
      <mesh position={[0, 12, 6.01]}>
        <boxGeometry args={[3, 3, 0.1]} />
        <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={0.3} />
      </mesh>
      <mesh position={[0, 12, 6.02]}>
        <boxGeometry args={[0.8, 2.5, 0.1]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0, 12, 6.02]}>
        <boxGeometry args={[2.5, 0.8, 0.1]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      
      <mesh position={[0, 2, 6.01]} castShadow>
        <boxGeometry args={[5, 4, 0.2]} />
        <meshStandardMaterial color="#87ceeb" transparent opacity={0.7} metalness={0.3} />
      </mesh>
      
      {[-6, 6].map((x, i) => (
        <group key={i}>
          {[4, 8, 12].map((y, j) => (
            <Window key={j} position={[x, y, 6.01]} size={[2, 2]} />
          ))}
        </group>
      ))}
      
      <mesh position={[0, 0.05, 10]} receiveShadow>
        <boxGeometry args={[8, 0.1, 6]} />
        <meshStandardMaterial color="#404040" roughness={0.8} />
      </mesh>

      <BuildingLabel text="Hospital" position={[0, 18, 0]} />
    </group>
  );
}

export function Cafe({ position, rotation = [0, 0, 0] }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 3, 0]} castShadow receiveShadow>
        <boxGeometry args={[12, 6, 10]} />
        <meshStandardMaterial color="#8b4513" roughness={0.8} />
      </mesh>
      
      <mesh position={[0, 6.5, 0]} castShadow>
        <boxGeometry args={[14, 1, 12]} />
        <meshStandardMaterial color="#654321" roughness={0.7} />
      </mesh>
      
      <mesh position={[0, 3, 5.01]}>
        <boxGeometry args={[8, 4, 0.1]} />
        <meshStandardMaterial color="#87ceeb" transparent opacity={0.6} metalness={0.2} />
      </mesh>
      
      <mesh position={[4.5, 2.5, 5.01]} castShadow>
        <boxGeometry args={[2, 4, 0.2]} />
        <meshStandardMaterial color="#4a3728" roughness={0.6} />
      </mesh>
      
      <mesh position={[0, 5.5, 5.1]}>
        <boxGeometry args={[6, 1, 0.1]} />
        <meshStandardMaterial color="#ffd700" emissive="#ffd700" emissiveIntensity={0.2} />
      </mesh>
      
      <mesh position={[0, 0.05, 8]} receiveShadow>
        <boxGeometry args={[10, 0.1, 4]} />
        <meshStandardMaterial color="#deb887" roughness={0.9} />
      </mesh>
      
      {[-2, 2].map((x, i) => (
        <group key={i} position={[x, 0, 9]}>
          <mesh position={[0, 0.4, 0]} castShadow>
            <cylinderGeometry args={[0.8, 0.8, 0.1, 16]} />
            <meshStandardMaterial color="#8b4513" roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.2, 0]} castShadow>
            <cylinderGeometry args={[0.1, 0.1, 0.4, 8]} />
            <meshStandardMaterial color="#333333" metalness={0.7} />
          </mesh>
        </group>
      ))}

      <BuildingLabel text="Cafe" position={[0, 10, 0]} />
    </group>
  );
}

export function Office({ position, rotation = [0, 0, 0] }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 12.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[18, 25, 14]} />
        <meshStandardMaterial color="#4a5568" roughness={0.7} metalness={0.05} />
      </mesh>
      
      {[-6, -2, 2, 6].map((x, xi) => (
        <group key={xi}>
          {[3, 7, 11, 15, 19, 23].map((y, yi) => (
            <Window 
              key={yi} 
              position={[x, y, 7.01]} 
              size={[2.5, 2.5]}
            />
          ))}
        </group>
      ))}
      
      <mesh position={[0, 2.5, 7.01]} castShadow>
        <boxGeometry args={[6, 5, 0.2]} />
        <meshStandardMaterial color="#2a3a4e" roughness={0.8} metalness={0} />
      </mesh>
      
      <mesh position={[0, 25.5, 0]} castShadow>
        <boxGeometry args={[20, 1, 16]} />
        <meshStandardMaterial color="#2d3748" roughness={0.8} metalness={0} />
      </mesh>

      <BuildingLabel text="Office" position={[0, 30, 0]} />
    </group>
  );
}

export function Mall({ position, rotation = [0, 0, 0] }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 6, 0]} castShadow receiveShadow>
        <boxGeometry args={[30, 12, 20]} />
        <meshStandardMaterial color="#e8e8e8" roughness={0.8} metalness={0} />
      </mesh>
      
      <mesh position={[0, 3, 10.01]}>
        <boxGeometry args={[20, 6, 0.1]} />
        <meshStandardMaterial color="#7a9aaa" roughness={0.7} metalness={0.05} />
      </mesh>
      
      <mesh position={[0, 2.5, 10.1]} castShadow>
        <boxGeometry args={[6, 5, 0.3]} />
        <meshStandardMaterial color="#333333" roughness={0.8} metalness={0} />
      </mesh>
      
      <mesh position={[0, 10, 10.1]}>
        <boxGeometry args={[15, 2, 0.2]} />
        <meshStandardMaterial 
          color="#e060a0" 
          roughness={0.7}
          metalness={0}
        />
      </mesh>
      
      <mesh position={[0, 12.5, 0]} castShadow>
        <boxGeometry args={[32, 1, 22]} />
        <meshStandardMaterial color="#a0a0a0" roughness={0.8} metalness={0} />
      </mesh>

      <BuildingLabel text="Entertainment" position={[0, 16, 0]} />
    </group>
  );
}

export function University({ position, rotation = [0, 0, 0] }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 5, 0]} castShadow receiveShadow>
        <boxGeometry args={[30, 10, 18]} />
        <meshStandardMaterial color="#8b7355" roughness={0.7} />
      </mesh>
      
      <mesh position={[0, 12, 0]} castShadow>
        <boxGeometry args={[10, 6, 10]} />
        <meshStandardMaterial color="#8b7355" roughness={0.7} />
      </mesh>
      <mesh position={[0, 16.5, 0]} castShadow>
        <cylinderGeometry args={[0, 4, 4, 4]} />
        <meshStandardMaterial color="#4a3728" roughness={0.8} />
      </mesh>
      
      {[-10, -5, 5, 10].map((x, i) => (
        <mesh key={i} position={[x, 5, 9.1]} castShadow>
          <cylinderGeometry args={[0.5, 0.5, 10, 8]} />
          <meshStandardMaterial color="#d4c4a8" roughness={0.6} />
        </mesh>
      ))}
      
      {[-10, -5, 5, 10].map((x, i) => (
        <group key={i}>
          {[3, 7].map((y, j) => (
            <Window key={j} position={[x, y, 9.01]} size={[2, 2]} />
          ))}
        </group>
      ))}
      
      <mesh position={[0, 2.5, 9.1]} castShadow>
        <boxGeometry args={[4, 5, 0.2]} />
        <meshStandardMaterial color="#4a3728" roughness={0.6} />
      </mesh>

      <BuildingLabel text="University" position={[0, 22, 0]} />
    </group>
  );
}

function Window({ position, size = [1.5, 2] }) {
  return (
    <mesh position={position}>
      <boxGeometry args={[size[0], size[1], 0.08]} />
      <meshStandardMaterial 
        color="#8fa8b8"
        roughness={0.75}
        metalness={0.05}
      />
    </mesh>
  );
}

function BuildingLabel({ text, position }) {
  return (
    <Text
      position={position}
      fontSize={2}
      color="#ffffff"
      anchorX="center"
      anchorY="middle"
      outlineWidth={0.15}
      outlineColor="#000000"
      font={undefined}
    >
      {text}
    </Text>
  );
}
