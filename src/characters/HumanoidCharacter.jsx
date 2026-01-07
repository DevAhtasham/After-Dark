import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const SKIN_COLOR = '#e8c4a8';
const HAIR_MALE = '#2a1a10';
const HAIR_FEMALE = '#3a2a1a';

export function HumanoidCharacter({ 
  position = [0, 0, 0],
  rotation = 0,
  animationState = 'idle',
  gender = 'MALE',
  animationTime = 0
}) {
  const groupRef = useRef();
  
  const shirtColor = gender === 'MALE' ? '#3b6ea8' : '#a85080';
  const pantsColor = '#2a3a4a';
  const hairColor = gender === 'MALE' ? HAIR_MALE : HAIR_FEMALE;

  const anim = useMemo(() => {
    if (animationState === 'idle') {
      return {
        bodyBob: Math.sin(animationTime * 1.5) * 0.01,
        armSwingL: Math.sin(animationTime * 1.5) * 0.05,
        armSwingR: Math.sin(animationTime * 1.5 + Math.PI) * 0.05,
        legSwingL: 0,
        legSwingR: 0,
        headTilt: Math.sin(animationTime * 0.8) * 0.02,
      };
    } else if (animationState === 'walk') {
      const t = animationTime * 4;
      return {
        bodyBob: Math.abs(Math.sin(t)) * 0.03,
        armSwingL: Math.sin(t) * 0.4,
        armSwingR: Math.sin(t + Math.PI) * 0.4,
        legSwingL: Math.sin(t) * 0.35,
        legSwingR: Math.sin(t + Math.PI) * 0.35,
        headTilt: 0,
      };
    } else if (animationState === 'run') {
      const t = animationTime * 7;
      return {
        bodyBob: Math.abs(Math.sin(t)) * 0.05,
        armSwingL: Math.sin(t) * 0.6,
        armSwingR: Math.sin(t + Math.PI) * 0.6,
        legSwingL: Math.sin(t) * 0.5,
        legSwingR: Math.sin(t + Math.PI) * 0.5,
        headTilt: Math.sin(t * 0.5) * 0.03,
      };
    }
    return { bodyBob: 0, armSwingL: 0, armSwingR: 0, legSwingL: 0, legSwingR: 0, headTilt: 0 };
  }, [animationState, animationTime]);

  return (
    <group ref={groupRef} position={position} rotation={[0, rotation, 0]}>
      <group position={[0, anim.bodyBob, 0]}>
        <Head 
          position={[0, 1.55, 0]} 
          tilt={anim.headTilt}
          gender={gender}
          hairColor={hairColor}
        />
        
        <Torso position={[0, 1.1, 0]} shirtColor={shirtColor} />
        
        <Arm 
          position={[0.22, 1.35, 0]} 
          swing={anim.armSwingL}
          shirtColor={shirtColor}
          side="left"
        />
        <Arm 
          position={[-0.22, 1.35, 0]} 
          swing={anim.armSwingR}
          shirtColor={shirtColor}
          side="right"
        />
        
        <Leg 
          position={[0.1, 0.55, 0]} 
          swing={anim.legSwingL}
          pantsColor={pantsColor}
        />
        <Leg 
          position={[-0.1, 0.55, 0]} 
          swing={anim.legSwingR}
          pantsColor={pantsColor}
        />
      </group>
    </group>
  );
}

function Head({ position, tilt, gender, hairColor }) {
  return (
    <group position={position} rotation={[tilt, 0, 0]}>
      <mesh castShadow>
        <sphereGeometry args={[0.12, 12, 12]} />
        <meshStandardMaterial color={SKIN_COLOR} roughness={0.8} metalness={0} />
      </mesh>
      
      <mesh position={[0, 0.02, 0.08]}>
        <boxGeometry args={[0.08, 0.04, 0.06]} />
        <meshStandardMaterial color={SKIN_COLOR} roughness={0.8} metalness={0} />
      </mesh>
      
      <mesh position={[0.035, 0.03, 0.1]}>
        <sphereGeometry args={[0.015, 6, 6]} />
        <meshStandardMaterial color="#2a1a10" roughness={0.5} metalness={0} />
      </mesh>
      <mesh position={[-0.035, 0.03, 0.1]}>
        <sphereGeometry args={[0.015, 6, 6]} />
        <meshStandardMaterial color="#2a1a10" roughness={0.5} metalness={0} />
      </mesh>
      
      {gender === 'MALE' ? (
        <mesh position={[0, 0.06, 0]} castShadow>
          <sphereGeometry args={[0.13, 12, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color={hairColor} roughness={0.9} metalness={0} />
        </mesh>
      ) : (
        <group>
          <mesh position={[0, 0.04, 0]} castShadow>
            <sphereGeometry args={[0.14, 12, 12, 0, Math.PI * 2, 0, Math.PI / 1.8]} />
            <meshStandardMaterial color={hairColor} roughness={0.9} metalness={0} />
          </mesh>
          <mesh position={[0.08, -0.05, -0.02]} castShadow>
            <capsuleGeometry args={[0.03, 0.15, 4, 6]} />
            <meshStandardMaterial color={hairColor} roughness={0.9} metalness={0} />
          </mesh>
          <mesh position={[-0.08, -0.05, -0.02]} castShadow>
            <capsuleGeometry args={[0.03, 0.15, 4, 6]} />
            <meshStandardMaterial color={hairColor} roughness={0.9} metalness={0} />
          </mesh>
        </group>
      )}
      
      <mesh position={[0, -0.1, 0]} castShadow>
        <cylinderGeometry args={[0.04, 0.05, 0.08, 8]} />
        <meshStandardMaterial color={SKIN_COLOR} roughness={0.8} metalness={0} />
      </mesh>
    </group>
  );
}

function Torso({ position, shirtColor }) {
  return (
    <group position={position}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.3, 0.35, 0.16]} />
        <meshStandardMaterial color={shirtColor} roughness={0.8} metalness={0} />
      </mesh>
      
      <mesh position={[0, 0.12, 0]} castShadow>
        <boxGeometry args={[0.32, 0.12, 0.14]} />
        <meshStandardMaterial color={shirtColor} roughness={0.8} metalness={0} />
      </mesh>
      
      <mesh position={[0, -0.22, 0]} castShadow>
        <boxGeometry args={[0.26, 0.1, 0.14]} />
        <meshStandardMaterial color="#2a3a4a" roughness={0.8} metalness={0} />
      </mesh>
    </group>
  );
}

function Arm({ position, swing, shirtColor, side }) {
  const xOffset = side === 'left' ? 0.06 : -0.06;
  
  return (
    <group position={position}>
      <group rotation={[swing, 0, side === 'left' ? 0.1 : -0.1]}>
        <mesh position={[xOffset, -0.1, 0]} castShadow>
          <capsuleGeometry args={[0.04, 0.12, 4, 6]} />
          <meshStandardMaterial color={shirtColor} roughness={0.8} metalness={0} />
        </mesh>
        
        <mesh position={[xOffset, -0.26, 0]} castShadow>
          <capsuleGeometry args={[0.032, 0.12, 4, 6]} />
          <meshStandardMaterial color={SKIN_COLOR} roughness={0.8} metalness={0} />
        </mesh>
        
        <mesh position={[xOffset, -0.38, 0]} castShadow>
          <sphereGeometry args={[0.035, 6, 6]} />
          <meshStandardMaterial color={SKIN_COLOR} roughness={0.8} metalness={0} />
        </mesh>
      </group>
    </group>
  );
}

function Leg({ position, swing, pantsColor }) {
  return (
    <group position={position}>
      <group rotation={[swing, 0, 0]}>
        <mesh position={[0, -0.15, 0]} castShadow>
          <capsuleGeometry args={[0.055, 0.2, 4, 6]} />
          <meshStandardMaterial color={pantsColor} roughness={0.8} metalness={0} />
        </mesh>
        
        <mesh position={[0, -0.38, 0]} castShadow>
          <capsuleGeometry args={[0.045, 0.16, 4, 6]} />
          <meshStandardMaterial color={pantsColor} roughness={0.8} metalness={0} />
        </mesh>
        
        <mesh position={[0, -0.52, 0.02]} castShadow>
          <boxGeometry args={[0.07, 0.05, 0.12]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.9} metalness={0} />
        </mesh>
      </group>
    </group>
  );
}

export function NPCHumanoid({ position, rotation = 0, variant = 0 }) {
  const colors = [
    { shirt: '#6b7280', pants: '#374151' },
    { shirt: '#f59e0b', pants: '#1e3a5f' },
    { shirt: '#10b981', pants: '#2a3a4a' },
    { shirt: '#8b5cf6', pants: '#1f2937' },
  ];
  
  const { shirt, pants } = colors[variant % colors.length];

  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh position={[0, 1.55, 0]} castShadow>
        <sphereGeometry args={[0.12, 10, 10]} />
        <meshStandardMaterial color={SKIN_COLOR} roughness={0.8} metalness={0} />
      </mesh>
      <mesh position={[0, 1.61, 0]} castShadow>
        <sphereGeometry args={[0.13, 10, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#3a2a1a" roughness={0.9} metalness={0} />
      </mesh>
      
      <mesh position={[0, 1.1, 0]} castShadow>
        <boxGeometry args={[0.3, 0.4, 0.16]} />
        <meshStandardMaterial color={shirt} roughness={0.8} metalness={0} />
      </mesh>
      
      <mesh position={[0.2, 1.1, 0]} castShadow>
        <capsuleGeometry args={[0.04, 0.25, 4, 6]} />
        <meshStandardMaterial color={shirt} roughness={0.8} metalness={0} />
      </mesh>
      <mesh position={[-0.2, 1.1, 0]} castShadow>
        <capsuleGeometry args={[0.04, 0.25, 4, 6]} />
        <meshStandardMaterial color={shirt} roughness={0.8} metalness={0} />
      </mesh>
      
      <mesh position={[0.08, 0.4, 0]} castShadow>
        <capsuleGeometry args={[0.05, 0.45, 4, 6]} />
        <meshStandardMaterial color={pants} roughness={0.8} metalness={0} />
      </mesh>
      <mesh position={[-0.08, 0.4, 0]} castShadow>
        <capsuleGeometry args={[0.05, 0.45, 4, 6]} />
        <meshStandardMaterial color={pants} roughness={0.8} metalness={0} />
      </mesh>
      
      <mesh position={[0.08, 0.03, 0.02]} castShadow>
        <boxGeometry args={[0.07, 0.05, 0.12]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.9} metalness={0} />
      </mesh>
      <mesh position={[-0.08, 0.03, 0.02]} castShadow>
        <boxGeometry args={[0.07, 0.05, 0.12]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.9} metalness={0} />
      </mesh>
    </group>
  );
}
