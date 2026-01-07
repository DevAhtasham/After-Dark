import { useRef, useEffect, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function PlayerCharacter({ 
  position, 
  rotation = 0, 
  isMoving = false, 
  isRunning = false,
  gender = 'MALE'
}) {
  const groupRef = useRef();
  const [animationTime, setAnimationTime] = useState(0);

  useFrame((state, delta) => {
    if (isMoving) {
      setAnimationTime(prev => prev + delta * (isRunning ? 12 : 8));
    }
  });

  const skinColor = '#e0b89d';
  const hairColor = gender === 'MALE' ? '#2a1810' : '#4a2c1a';
  const shirtColor = gender === 'MALE' ? '#3b82f6' : '#ec4899';
  const pantsColor = '#1e3a5f';

  const walkCycle = isMoving ? Math.sin(animationTime) * 0.5 : 0;
  const armSwing = isMoving ? Math.sin(animationTime) * 0.6 : 0;
  const bodyBob = isMoving ? Math.abs(Math.sin(animationTime * 2)) * 0.05 : 0;

  return (
    <group ref={groupRef} position={position} rotation={[0, rotation, 0]}>
      <group position={[0, bodyBob, 0]}>
        <Head 
          position={[0, 1.65, 0]} 
          skinColor={skinColor} 
          hairColor={hairColor}
          gender={gender}
        />
        
        <Torso 
          position={[0, 1.1, 0]} 
          color={shirtColor}
        />
        
        <Arm 
          position={[0.3, 1.3, 0]} 
          rotation={armSwing}
          skinColor={skinColor}
          sleeveColor={shirtColor}
        />
        <Arm 
          position={[-0.3, 1.3, 0]} 
          rotation={-armSwing}
          skinColor={skinColor}
          sleeveColor={shirtColor}
          mirror
        />
        
        <Leg 
          position={[0.12, 0.45, 0]} 
          rotation={walkCycle}
          pantsColor={pantsColor}
        />
        <Leg 
          position={[-0.12, 0.45, 0]} 
          rotation={-walkCycle}
          pantsColor={pantsColor}
          mirror
        />
      </group>
      
      <pointLight 
        position={[0, 2, 0]} 
        intensity={0.3} 
        distance={3} 
        color="#ffffff"
      />
    </group>
  );
}

function Head({ position, skinColor, hairColor, gender }) {
  return (
    <group position={position}>
      <mesh castShadow>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color={skinColor} roughness={0.8} />
      </mesh>
      
      {gender === 'MALE' ? (
        <mesh position={[0, 0.08, 0]} castShadow>
          <sphereGeometry args={[0.16, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color={hairColor} roughness={0.9} />
        </mesh>
      ) : (
        <group>
          <mesh position={[0, 0.05, 0]} castShadow>
            <sphereGeometry args={[0.17, 16, 16, 0, Math.PI * 2, 0, Math.PI / 1.5]} />
            <meshStandardMaterial color={hairColor} roughness={0.9} />
          </mesh>
          <mesh position={[0.1, -0.05, -0.05]} castShadow>
            <capsuleGeometry args={[0.04, 0.2, 4, 8]} />
            <meshStandardMaterial color={hairColor} roughness={0.9} />
          </mesh>
          <mesh position={[-0.1, -0.05, -0.05]} castShadow>
            <capsuleGeometry args={[0.04, 0.2, 4, 8]} />
            <meshStandardMaterial color={hairColor} roughness={0.9} />
          </mesh>
        </group>
      )}
      
      <mesh position={[0.05, 0.02, 0.12]}>
        <sphereGeometry args={[0.02, 8, 8]} />
        <meshStandardMaterial color="#2a1810" />
      </mesh>
      <mesh position={[-0.05, 0.02, 0.12]}>
        <sphereGeometry args={[0.02, 8, 8]} />
        <meshStandardMaterial color="#2a1810" />
      </mesh>
      
      <mesh position={[0, -0.03, 0.13]}>
        <sphereGeometry args={[0.02, 8, 8]} />
        <meshStandardMaterial color={skinColor} roughness={0.8} />
      </mesh>
    </group>
  );
}

function Torso({ position, color }) {
  return (
    <group position={position}>
      <mesh castShadow>
        <boxGeometry args={[0.35, 0.45, 0.2]} />
        <meshStandardMaterial color={color} roughness={0.7} />
      </mesh>
      
      <mesh position={[0, -0.28, 0]} castShadow>
        <boxGeometry args={[0.3, 0.15, 0.18]} />
        <meshStandardMaterial color="#1e3a5f" roughness={0.7} />
      </mesh>
    </group>
  );
}

function Arm({ position, rotation, skinColor, sleeveColor, mirror = false }) {
  const side = mirror ? -1 : 1;
  
  return (
    <group position={position}>
      <group rotation={[rotation, 0, side * 0.1]}>
        <mesh position={[side * 0.08, -0.1, 0]} castShadow>
          <capsuleGeometry args={[0.045, 0.15, 4, 8]} />
          <meshStandardMaterial color={sleeveColor} roughness={0.7} />
        </mesh>
        
        <mesh position={[side * 0.08, -0.3, 0]} castShadow>
          <capsuleGeometry args={[0.035, 0.15, 4, 8]} />
          <meshStandardMaterial color={skinColor} roughness={0.8} />
        </mesh>
        
        <mesh position={[side * 0.08, -0.45, 0]} castShadow>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshStandardMaterial color={skinColor} roughness={0.8} />
        </mesh>
      </group>
    </group>
  );
}

function Leg({ position, rotation, pantsColor, mirror = false }) {
  return (
    <group position={position}>
      <group rotation={[rotation, 0, 0]}>
        <mesh position={[0, -0.15, 0]} castShadow>
          <capsuleGeometry args={[0.06, 0.25, 4, 8]} />
          <meshStandardMaterial color={pantsColor} roughness={0.7} />
        </mesh>
        
        <mesh position={[0, -0.38, 0]} castShadow>
          <capsuleGeometry args={[0.05, 0.2, 4, 8]} />
          <meshStandardMaterial color={pantsColor} roughness={0.7} />
        </mesh>
        
        <mesh position={[0, -0.52, 0.03]} castShadow>
          <boxGeometry args={[0.08, 0.06, 0.14]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.8} />
        </mesh>
      </group>
    </group>
  );
}

export function NPCCharacter({ position, rotation = 0, type = 'civilian' }) {
  const colors = {
    civilian: { shirt: '#6b7280', pants: '#374151', hair: '#4a3728' },
    worker: { shirt: '#f59e0b', pants: '#1e3a5f', hair: '#2a1810' },
    student: { shirt: '#ffffff', pants: '#1e3a5f', hair: '#8b4513' },
  };

  const { shirt, pants, hair } = colors[type] || colors.civilian;

  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh position={[0, 1.65, 0]} castShadow>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#e0b89d" roughness={0.8} />
      </mesh>
      <mesh position={[0, 1.73, 0]} castShadow>
        <sphereGeometry args={[0.16, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={hair} roughness={0.9} />
      </mesh>
      
      <mesh position={[0, 1.1, 0]} castShadow>
        <boxGeometry args={[0.35, 0.45, 0.2]} />
        <meshStandardMaterial color={shirt} roughness={0.7} />
      </mesh>
      
      <mesh position={[0.25, 1.1, 0]} castShadow>
        <capsuleGeometry args={[0.045, 0.3, 4, 8]} />
        <meshStandardMaterial color={shirt} roughness={0.7} />
      </mesh>
      <mesh position={[-0.25, 1.1, 0]} castShadow>
        <capsuleGeometry args={[0.045, 0.3, 4, 8]} />
        <meshStandardMaterial color={shirt} roughness={0.7} />
      </mesh>
      
      <mesh position={[0.1, 0.4, 0]} castShadow>
        <capsuleGeometry args={[0.06, 0.5, 4, 8]} />
        <meshStandardMaterial color={pants} roughness={0.7} />
      </mesh>
      <mesh position={[-0.1, 0.4, 0]} castShadow>
        <capsuleGeometry args={[0.06, 0.5, 4, 8]} />
        <meshStandardMaterial color={pants} roughness={0.7} />
      </mesh>
    </group>
  );
}
