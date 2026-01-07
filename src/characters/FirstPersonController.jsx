import { useRef, useState, useEffect, useCallback } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const WALK_SPEED = 5;
const RUN_SPEED = 10;
const MOUSE_SENSITIVITY = 0.002;
const HEAD_HEIGHT = 1.65;
const WORLD_BOUNDS = 95;
const COLLISION_RADIUS = 2;

export function FirstPersonController({
  initialPosition = [0, 0, 10],
  onPositionChange,
  onNearBuilding,
  buildings = [],
  gender = 'FEMALE',
}) {
  const { camera, gl } = useThree();
  const [position, setPosition] = useState(() => new THREE.Vector3(...initialPosition));
  const velocity = useRef(new THREE.Vector3());
  const keysPressed = useRef({});
  const isRunning = useRef(false);
  const yaw = useRef(0);
  const pitch = useRef(0);
  const isPointerLocked = useRef(false);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const previewStartTime = useRef(0);
  const previewAngle = useRef(0);
  const savedYaw = useRef(0);
  const savedPitch = useRef(0);

  useEffect(() => {
    camera.position.set(initialPosition[0], HEAD_HEIGHT, initialPosition[2]);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      keysPressed.current[e.code] = true;
      if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
        isRunning.current = true;
      }
      if (e.code === 'KeyR' && !isPreviewMode) {
        savedYaw.current = yaw.current;
        savedPitch.current = pitch.current;
        setIsPreviewMode(true);
        previewStartTime.current = Date.now();
        previewAngle.current = 0;
        if (document.pointerLockElement) {
          document.exitPointerLock();
        }
      }
    };

    const handleKeyUp = (e) => {
      keysPressed.current[e.code] = false;
      if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
        isRunning.current = false;
      }
    };

    const handleMouseMove = (e) => {
      if (!isPointerLocked.current) return;
      
      yaw.current -= e.movementX * MOUSE_SENSITIVITY;
      pitch.current -= e.movementY * MOUSE_SENSITIVITY;
      pitch.current = Math.max(-Math.PI / 2.5, Math.min(Math.PI / 2.5, pitch.current));
    };

    const handleClick = () => {
      if (!isPointerLocked.current) {
        gl.domElement.requestPointerLock();
      }
    };

    const handlePointerLockChange = () => {
      isPointerLocked.current = document.pointerLockElement === gl.domElement;
    };

    const handlePointerLockError = () => {
      console.error('Pointer lock failed');
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('mousemove', handleMouseMove);
    gl.domElement.addEventListener('click', handleClick);
    document.addEventListener('pointerlockchange', handlePointerLockChange);
    document.addEventListener('pointerlockerror', handlePointerLockError);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('mousemove', handleMouseMove);
      gl.domElement.removeEventListener('click', handleClick);
      document.removeEventListener('pointerlockchange', handlePointerLockChange);
      document.removeEventListener('pointerlockerror', handlePointerLockError);
    };
  }, [gl]);

  const checkBuildingCollision = useCallback((newPos) => {
    for (const building of buildings) {
      const buildingPos = new THREE.Vector3(...building.position);
      const distance = newPos.distanceTo(buildingPos);
      
      if (distance < (building.interactionRadius - COLLISION_RADIUS)) {
        return true;
      }
    }
    return false;
  }, [buildings]);

  const checkBuildingProximity = useCallback((pos) => {
    let nearestBuilding = null;
    let nearestDistance = Infinity;

    buildings.forEach(building => {
      const buildingPos = new THREE.Vector3(...building.position);
      const distance = pos.distanceTo(buildingPos);
      
      if (distance < building.interactionRadius && distance < nearestDistance) {
        nearestDistance = distance;
        nearestBuilding = building;
      }
    });

    if (onNearBuilding) {
      onNearBuilding(nearestBuilding);
    }
  }, [buildings, onNearBuilding]);

  useFrame((state, delta) => {
    if (isPreviewMode) {
      const elapsed = (Date.now() - previewStartTime.current) / 1000;
      
      if (elapsed >= 15) {
        setIsPreviewMode(false);
        yaw.current = savedYaw.current;
        pitch.current = savedPitch.current;
        camera.position.set(position.x, HEAD_HEIGHT, position.z);
        const euler = new THREE.Euler(pitch.current, yaw.current, 0, 'YXZ');
        camera.quaternion.setFromEuler(euler);
        return;
      }
      
      previewAngle.current += delta * (Math.PI * 2 / 15);
      
      const radius = 3;
      const height = 1.5;
      const camX = position.x + Math.sin(previewAngle.current) * radius;
      const camZ = position.z + Math.cos(previewAngle.current) * radius;
      const camY = height;
      
      camera.position.set(camX, camY, camZ);
      camera.lookAt(position.x, 1.0, position.z);
      
      return;
    }

    const keys = keysPressed.current;
    const speed = isRunning.current ? RUN_SPEED : WALK_SPEED;
    
    const euler = new THREE.Euler(pitch.current, yaw.current, 0, 'YXZ');
    camera.quaternion.setFromEuler(euler);

    let moveX = 0;
    let moveZ = 0;

    if (keys['KeyW'] || keys['ArrowUp']) moveZ = -1;
    if (keys['KeyS'] || keys['ArrowDown']) moveZ = 1;
    if (keys['KeyA'] || keys['ArrowLeft']) moveX = -1;
    if (keys['KeyD'] || keys['ArrowRight']) moveX = 1;

    if (moveX !== 0 || moveZ !== 0) {
      const forward = new THREE.Vector3(0, 0, -1);
      forward.applyQuaternion(camera.quaternion);
      forward.y = 0;
      forward.normalize();

      const right = new THREE.Vector3(1, 0, 0);
      right.applyQuaternion(camera.quaternion);
      right.y = 0;
      right.normalize();

      velocity.current.set(0, 0, 0);
      velocity.current.addScaledVector(forward, -moveZ * speed * delta);
      velocity.current.addScaledVector(right, moveX * speed * delta);

      const newPosition = position.clone();
      newPosition.add(velocity.current);

      newPosition.x = Math.max(-WORLD_BOUNDS, Math.min(WORLD_BOUNDS, newPosition.x));
      newPosition.z = Math.max(-WORLD_BOUNDS, Math.min(WORLD_BOUNDS, newPosition.z));
      newPosition.y = 0;

      if (!checkBuildingCollision(newPosition)) {
        setPosition(newPosition);
        camera.position.set(newPosition.x, HEAD_HEIGHT, newPosition.z);

        if (onPositionChange) {
          onPositionChange([newPosition.x, newPosition.y, newPosition.z]);
        }

        checkBuildingProximity(newPosition);
      }
    } else {
      camera.position.set(position.x, HEAD_HEIGHT, position.z);
    }
  });

  return (
    <>
      {!isPreviewMode && <FirstPersonBody gender={gender} pitch={pitch.current} />}
      {isPreviewMode && <FullCharacterBody gender={gender} position={position} />}
    </>
  );
}

export function PlayerBody({ position, rotation, gender = 'FEMALE' }) {
  return (
    <group position={[position[0], 0, position[2]]} rotation={[0, rotation, 0]}>
      <RealisticFemaleBody />
    </group>
  );
}

function FirstPersonBody({ gender, pitch }) {
  const { camera } = useThree();
  
  return (
    <group position={[camera.position.x, 0, camera.position.z]} rotation={[0, 0, 0]}>
      {gender === 'FEMALE' ? <FemaleFirstPersonBody pitch={pitch} /> : <MaleFirstPersonBody pitch={pitch} />}
    </group>
  );
}

function FullCharacterBody({ gender, position }) {
  return (
    <group position={[position.x, 0, position.z]}>
      {gender === 'FEMALE' ? <CompleteFemaleBody /> : <CompleteMaleBody />}
    </group>
  );
}

function CompleteFemaleBody() {
  const skinTone = '#f4d4b8';
  const hairColor = '#5a3a2a';
  const bikiniTopColor = '#e84a5f';
  const bikiniBottomColor = '#e84a5f';

  return (
    <group>
      <mesh position={[0, 1.58, 0]} castShadow receiveShadow>
        <sphereGeometry args={[0.13, 32, 32]} />
        <meshStandardMaterial color={skinTone} roughness={0.6} metalness={0} />
      </mesh>
      
      <mesh position={[0, 1.58, 0.08]} castShadow>
        <sphereGeometry args={[0.14, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={hairColor} roughness={0.9} metalness={0} />
      </mesh>
      
      <mesh position={[0, 1.7, 0]} castShadow>
        <sphereGeometry args={[0.12, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={hairColor} roughness={0.9} metalness={0} />
      </mesh>

      <mesh position={[0, 1.45, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.06, 0.06, 0.08, 16]} />
        <meshStandardMaterial color={skinTone} roughness={0.6} metalness={0} />
      </mesh>

      <mesh position={[0, 1.25, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.12, 0.1, 0.3, 32]} />
        <meshStandardMaterial color={skinTone} roughness={0.6} metalness={0} />
      </mesh>

      <mesh position={[0.11, 1.28, 0]} castShadow receiveShadow>
        <sphereGeometry args={[0.09, 32, 32]} />
        <meshStandardMaterial color={skinTone} roughness={0.65} metalness={0} />
      </mesh>
      <mesh position={[-0.11, 1.28, 0]} castShadow receiveShadow>
        <sphereGeometry args={[0.09, 32, 32]} />
        <meshStandardMaterial color={skinTone} roughness={0.65} metalness={0} />
      </mesh>
      
      <mesh position={[0.11, 1.28, 0.05]} castShadow>
        <sphereGeometry args={[0.045, 16, 16]} />
        <meshStandardMaterial color={bikiniTopColor} roughness={0.7} metalness={0} />
      </mesh>
      <mesh position={[-0.11, 1.28, 0.05]} castShadow>
        <sphereGeometry args={[0.045, 16, 16]} />
        <meshStandardMaterial color={bikiniTopColor} roughness={0.7} metalness={0} />
      </mesh>

      <mesh position={[0, 1.05, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.1, 0.12, 0.25, 32]} />
        <meshStandardMaterial color={skinTone} roughness={0.6} metalness={0} />
      </mesh>

      <mesh position={[0, 0.92, 0]} castShadow receiveShadow>
        <sphereGeometry args={[0.08, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={skinTone} roughness={0.6} metalness={0} />
      </mesh>

      <group position={[0.16, 1.2, 0]}>
        <mesh position={[0, -0.15, 0]} rotation={[0, 0, 0.1]} castShadow receiveShadow>
          <cylinderGeometry args={[0.04, 0.035, 0.3, 16]} />
          <meshStandardMaterial color={skinTone} roughness={0.6} metalness={0} />
        </mesh>
        <mesh position={[0.02, -0.35, 0]} rotation={[0, 0, 0.15]} castShadow receiveShadow>
          <cylinderGeometry args={[0.032, 0.028, 0.28, 16]} />
          <meshStandardMaterial color={skinTone} roughness={0.6} metalness={0} />
        </mesh>
        <mesh position={[0.03, -0.5, 0]} castShadow receiveShadow>
          <sphereGeometry args={[0.03, 16, 16]} />
          <meshStandardMaterial color={skinTone} roughness={0.6} metalness={0} />
        </mesh>
      </group>

      <group position={[-0.16, 1.2, 0]}>
        <mesh position={[0, -0.15, 0]} rotation={[0, 0, -0.1]} castShadow receiveShadow>
          <cylinderGeometry args={[0.04, 0.035, 0.3, 16]} />
          <meshStandardMaterial color={skinTone} roughness={0.6} metalness={0} />
        </mesh>
        <mesh position={[-0.02, -0.35, 0]} rotation={[0, 0, -0.15]} castShadow receiveShadow>
          <cylinderGeometry args={[0.032, 0.028, 0.28, 16]} />
          <meshStandardMaterial color={skinTone} roughness={0.6} metalness={0} />
        </mesh>
        <mesh position={[-0.03, -0.5, 0]} castShadow receiveShadow>
          <sphereGeometry args={[0.03, 16, 16]} />
          <meshStandardMaterial color={skinTone} roughness={0.6} metalness={0} />
        </mesh>
      </group>

      <group position={[0.09, 0.85, 0]}>
        <mesh position={[0, -0.2, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.065, 0.055, 0.4, 24]} />
          <meshStandardMaterial color={skinTone} roughness={0.55} metalness={0} />
        </mesh>
        <mesh position={[0, -0.42, 0]} castShadow receiveShadow>
          <sphereGeometry args={[0.058, 24, 24]} />
          <meshStandardMaterial color={skinTone} roughness={0.55} metalness={0} />
        </mesh>
        <mesh position={[0, -0.62, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.048, 0.042, 0.35, 24]} />
          <meshStandardMaterial color={skinTone} roughness={0.5} metalness={0} />
        </mesh>
        <mesh position={[0, -0.82, 0]} castShadow receiveShadow>
          <sphereGeometry args={[0.045, 24, 24]} />
          <meshStandardMaterial color={skinTone} roughness={0.5} metalness={0} />
        </mesh>
        <group position={[0, -0.92, 0.02]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.08, 0.04, 0.12]} />
            <meshStandardMaterial color={skinTone} roughness={0.5} metalness={0} />
          </mesh>
          <mesh position={[0, -0.02, 0.04]} castShadow receiveShadow>
            <sphereGeometry args={[0.018, 16, 16]} />
            <meshStandardMaterial color={skinTone} roughness={0.5} metalness={0} />
          </mesh>
        </group>
      </group>

      <group position={[-0.09, 0.85, 0]}>
        <mesh position={[0, -0.2, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.065, 0.055, 0.4, 24]} />
          <meshStandardMaterial color={skinTone} roughness={0.55} metalness={0} />
        </mesh>
        <mesh position={[0, -0.42, 0]} castShadow receiveShadow>
          <sphereGeometry args={[0.058, 24, 24]} />
          <meshStandardMaterial color={skinTone} roughness={0.55} metalness={0} />
        </mesh>
        <mesh position={[0, -0.62, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.048, 0.042, 0.35, 24]} />
          <meshStandardMaterial color={skinTone} roughness={0.5} metalness={0} />
        </mesh>
        <mesh position={[0, -0.82, 0]} castShadow receiveShadow>
          <sphereGeometry args={[0.045, 24, 24]} />
          <meshStandardMaterial color={skinTone} roughness={0.5} metalness={0} />
        </mesh>
        <group position={[0, -0.92, 0.02]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.08, 0.04, 0.12]} />
            <meshStandardMaterial color={skinTone} roughness={0.5} metalness={0} />
          </mesh>
          <mesh position={[0, -0.02, 0.04]} castShadow receiveShadow>
            <sphereGeometry args={[0.018, 16, 16]} />
            <meshStandardMaterial color={skinTone} roughness={0.5} metalness={0} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

function CompleteMaleBody() {
  const skinTone = '#e8c4a8';
  const hairColor = '#2a1a12';
  const shirtColor = '#3b6ea8';
  const pantsColor = '#2a3a52';

  return (
    <group>
      <mesh position={[0, 1.58, 0]} castShadow receiveShadow>
        <sphereGeometry args={[0.13, 32, 32]} />
        <meshStandardMaterial color={skinTone} roughness={0.6} metalness={0} />
      </mesh>
      
      <mesh position={[0, 1.58, 0.08]} castShadow>
        <sphereGeometry args={[0.14, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={hairColor} roughness={0.9} metalness={0} />
      </mesh>

      <mesh position={[0, 1.45, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.06, 0.06, 0.08, 16]} />
        <meshStandardMaterial color={skinTone} roughness={0.6} metalness={0} />
      </mesh>

      <mesh position={[0, 1.2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.14, 0.12, 0.35, 32]} />
        <meshStandardMaterial color={shirtColor} roughness={0.85} metalness={0} />
      </mesh>

      <mesh position={[0, 0.98, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.12, 0.13, 0.25, 32]} />
        <meshStandardMaterial color={shirtColor} roughness={0.85} metalness={0} />
      </mesh>

      <group position={[0.18, 1.2, 0]}>
        <mesh position={[0, -0.15, 0]} rotation={[0, 0, 0.1]} castShadow receiveShadow>
          <cylinderGeometry args={[0.045, 0.04, 0.3, 16]} />
          <meshStandardMaterial color={shirtColor} roughness={0.85} metalness={0} />
        </mesh>
        <mesh position={[0.02, -0.35, 0]} rotation={[0, 0, 0.15]} castShadow receiveShadow>
          <cylinderGeometry args={[0.035, 0.03, 0.28, 16]} />
          <meshStandardMaterial color={skinTone} roughness={0.6} metalness={0} />
        </mesh>
        <mesh position={[0.03, -0.5, 0]} castShadow receiveShadow>
          <sphereGeometry args={[0.032, 16, 16]} />
          <meshStandardMaterial color={skinTone} roughness={0.6} metalness={0} />
        </mesh>
      </group>

      <group position={[-0.18, 1.2, 0]}>
        <mesh position={[0, -0.15, 0]} rotation={[0, 0, -0.1]} castShadow receiveShadow>
          <cylinderGeometry args={[0.045, 0.04, 0.3, 16]} />
          <meshStandardMaterial color={shirtColor} roughness={0.85} metalness={0} />
        </mesh>
        <mesh position={[-0.02, -0.35, 0]} rotation={[0, 0, -0.15]} castShadow receiveShadow>
          <cylinderGeometry args={[0.035, 0.03, 0.28, 16]} />
          <meshStandardMaterial color={skinTone} roughness={0.6} metalness={0} />
        </mesh>
        <mesh position={[-0.03, -0.5, 0]} castShadow receiveShadow>
          <sphereGeometry args={[0.032, 16, 16]} />
          <meshStandardMaterial color={skinTone} roughness={0.6} metalness={0} />
        </mesh>
      </group>

      <group position={[0.09, 0.82, 0]}>
        <mesh position={[0, -0.2, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.068, 0.058, 0.4, 24]} />
          <meshStandardMaterial color={pantsColor} roughness={0.9} metalness={0} />
        </mesh>
        <mesh position={[0, -0.42, 0]} castShadow receiveShadow>
          <sphereGeometry args={[0.06, 24, 24]} />
          <meshStandardMaterial color={pantsColor} roughness={0.9} metalness={0} />
        </mesh>
        <mesh position={[0, -0.62, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.05, 0.045, 0.35, 24]} />
          <meshStandardMaterial color={pantsColor} roughness={0.9} metalness={0} />
        </mesh>
        <mesh position={[0, -0.82, 0]} castShadow receiveShadow>
          <sphereGeometry args={[0.047, 24, 24]} />
          <meshStandardMaterial color={pantsColor} roughness={0.9} metalness={0} />
        </mesh>
        <mesh position={[0, -0.92, 0.02]} castShadow receiveShadow>
          <boxGeometry args={[0.09, 0.05, 0.14]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.9} metalness={0} />
        </mesh>
      </group>

      <group position={[-0.09, 0.82, 0]}>
        <mesh position={[0, -0.2, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.068, 0.058, 0.4, 24]} />
          <meshStandardMaterial color={pantsColor} roughness={0.9} metalness={0} />
        </mesh>
        <mesh position={[0, -0.42, 0]} castShadow receiveShadow>
          <sphereGeometry args={[0.06, 24, 24]} />
          <meshStandardMaterial color={pantsColor} roughness={0.9} metalness={0} />
        </mesh>
        <mesh position={[0, -0.62, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.05, 0.045, 0.35, 24]} />
          <meshStandardMaterial color={pantsColor} roughness={0.9} metalness={0} />
        </mesh>
        <mesh position={[0, -0.82, 0]} castShadow receiveShadow>
          <sphereGeometry args={[0.047, 24, 24]} />
          <meshStandardMaterial color={pantsColor} roughness={0.9} metalness={0} />
        </mesh>
        <mesh position={[0, -0.92, 0.02]} castShadow receiveShadow>
          <boxGeometry args={[0.09, 0.05, 0.14]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.9} metalness={0} />
        </mesh>
      </group>
    </group>
  );
}

function FemaleFirstPersonBody({ pitch }) {
  const skinTone = '#f4d4b8';
  const bikiniTopColor = '#e84a5f';
  const bikiniBottomColor = '#e84a5f';
  const shoeColor = '#8b6f47';
  
  const bodyOffset = Math.sin(pitch) * 0.2;

  return (
    <group position={[0, 1.65 + bodyOffset, 0]}>
      <group position={[0, -0.3, 0.35]} rotation={[pitch * 0.25, 0, 0]}>
        <mesh position={[0.09, -0.08, 0]} castShadow receiveShadow>
          <sphereGeometry args={[0.11, 32, 32]} />
          <meshStandardMaterial 
            color={skinTone}
            roughness={0.65}
            metalness={0}
            envMapIntensity={0.4}
          />
        </mesh>
        <mesh position={[-0.09, -0.08, 0]} castShadow receiveShadow>
          <sphereGeometry args={[0.11, 32, 32]} />
          <meshStandardMaterial 
            color={skinTone}
            roughness={0.65}
            metalness={0}
            envMapIntensity={0.4}
          />
        </mesh>
        
        <mesh position={[0.09, -0.08, -0.05]} castShadow>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshStandardMaterial color={bikiniTopColor} roughness={0.7} metalness={0} />
        </mesh>
        <mesh position={[-0.09, -0.08, -0.05]} castShadow>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshStandardMaterial color={bikiniTopColor} roughness={0.7} metalness={0} />
        </mesh>
        
        <mesh position={[0, -0.22, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.08, 0.11, 0.18, 32]} />
          <meshStandardMaterial 
            color={skinTone}
            roughness={0.6}
            metalness={0}
            envMapIntensity={0.4}
          />
        </mesh>
        
        <mesh position={[0, -0.35, 0]} castShadow receiveShadow>
          <sphereGeometry args={[0.065, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial 
            color={skinTone}
            roughness={0.6}
            metalness={0}
            envMapIntensity={0.4}
          />
        </mesh>
      </group>

      <group position={[0, -0.75, 0.25]} rotation={[pitch * 0.4, 0, 0]}>
        <mesh position={[0.09, -0.15, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.065, 0.055, 0.4, 24]} />
          <meshStandardMaterial 
            color={skinTone}
            roughness={0.55}
            metalness={0}
            envMapIntensity={0.5}
          />
        </mesh>
        <mesh position={[-0.09, -0.15, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.065, 0.055, 0.4, 24]} />
          <meshStandardMaterial 
            color={skinTone}
            roughness={0.55}
            metalness={0}
            envMapIntensity={0.5}
          />
        </mesh>
        
        <mesh position={[0.09, -0.38, 0]} castShadow receiveShadow>
          <sphereGeometry args={[0.058, 24, 24]} />
          <meshStandardMaterial 
            color={skinTone}
            roughness={0.55}
            metalness={0}
            envMapIntensity={0.5}
          />
        </mesh>
        <mesh position={[-0.09, -0.38, 0]} castShadow receiveShadow>
          <sphereGeometry args={[0.058, 24, 24]} />
          <meshStandardMaterial 
            color={skinTone}
            roughness={0.55}
            metalness={0}
            envMapIntensity={0.5}
          />
        </mesh>
        
        <mesh position={[0.09, -0.58, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.048, 0.042, 0.35, 24]} />
          <meshStandardMaterial 
            color={skinTone}
            roughness={0.5}
            metalness={0}
            envMapIntensity={0.5}
          />
        </mesh>
        <mesh position={[-0.09, -0.58, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.048, 0.042, 0.35, 24]} />
          <meshStandardMaterial 
            color={skinTone}
            roughness={0.5}
            metalness={0}
            envMapIntensity={0.5}
          />
        </mesh>
        
        <mesh position={[0.09, -0.78, 0]} castShadow receiveShadow>
          <sphereGeometry args={[0.045, 24, 24]} />
          <meshStandardMaterial 
            color={skinTone}
            roughness={0.5}
            metalness={0}
            envMapIntensity={0.5}
          />
        </mesh>
        <mesh position={[-0.09, -0.78, 0]} castShadow receiveShadow>
          <sphereGeometry args={[0.045, 24, 24]} />
          <meshStandardMaterial 
            color={skinTone}
            roughness={0.5}
            metalness={0}
            envMapIntensity={0.5}
          />
        </mesh>
        
        <group position={[0.09, -0.88, 0.02]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.08, 0.04, 0.12]} />
            <meshStandardMaterial 
              color={skinTone}
              roughness={0.5}
              metalness={0}
            />
          </mesh>
          <mesh position={[0, -0.02, 0.04]} castShadow receiveShadow>
            <sphereGeometry args={[0.018, 16, 16]} />
            <meshStandardMaterial 
              color={skinTone}
              roughness={0.5}
              metalness={0}
            />
          </mesh>
          <mesh position={[0.02, -0.02, 0.05]} castShadow receiveShadow>
            <sphereGeometry args={[0.015, 16, 16]} />
            <meshStandardMaterial 
              color={skinTone}
              roughness={0.5}
              metalness={0}
            />
          </mesh>
          <mesh position={[-0.02, -0.02, 0.05]} castShadow receiveShadow>
            <sphereGeometry args={[0.015, 16, 16]} />
            <meshStandardMaterial 
              color={skinTone}
              roughness={0.5}
              metalness={0}
            />
          </mesh>
        </group>
        
        <group position={[-0.09, -0.88, 0.02]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.08, 0.04, 0.12]} />
            <meshStandardMaterial 
              color={skinTone}
              roughness={0.5}
              metalness={0}
            />
          </mesh>
          <mesh position={[0, -0.02, 0.04]} castShadow receiveShadow>
            <sphereGeometry args={[0.018, 16, 16]} />
            <meshStandardMaterial 
              color={skinTone}
              roughness={0.5}
              metalness={0}
            />
          </mesh>
          <mesh position={[0.02, -0.02, 0.05]} castShadow receiveShadow>
            <sphereGeometry args={[0.015, 16, 16]} />
            <meshStandardMaterial 
              color={skinTone}
              roughness={0.5}
              metalness={0}
            />
          </mesh>
          <mesh position={[-0.02, -0.02, 0.05]} castShadow receiveShadow>
            <sphereGeometry args={[0.015, 16, 16]} />
            <meshStandardMaterial 
              color={skinTone}
              roughness={0.5}
              metalness={0}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
}

function MaleFirstPersonBody({ pitch }) {
  const skinTone = '#e8c4a8';
  const shirtColor = '#3b6ea8';
  const jeansColor = '#2a3a52';
  const shoeColor = '#1a1a1a';
  
  const bodyOffset = Math.sin(pitch) * 0.3;

  return (
    <group position={[0, 1.65 + bodyOffset, 0]}>
      <group position={[0, -0.25, 0.3]} rotation={[pitch * 0.3, 0, 0]}>
        <mesh position={[0, -0.2, 0]} castShadow>
          <boxGeometry args={[0.28, 0.25, 0.14]} />
          <meshStandardMaterial color={shirtColor} roughness={0.85} metalness={0} />
        </mesh>
      </group>

      <group position={[0, -0.8, 0.2]} rotation={[pitch * 0.5, 0, 0]}>
        <mesh position={[0.08, -0.2, 0]} castShadow>
          <capsuleGeometry args={[0.058, 0.35, 4, 8]} />
          <meshStandardMaterial color={jeansColor} roughness={0.9} metalness={0} />
        </mesh>
        <mesh position={[-0.08, -0.2, 0]} castShadow>
          <capsuleGeometry args={[0.058, 0.35, 4, 8]} />
          <meshStandardMaterial color={jeansColor} roughness={0.9} metalness={0} />
        </mesh>
        
        <mesh position={[0.08, -0.48, 0]} castShadow>
          <capsuleGeometry args={[0.048, 0.25, 4, 8]} />
          <meshStandardMaterial color={jeansColor} roughness={0.9} metalness={0} />
        </mesh>
        <mesh position={[-0.08, -0.48, 0]} castShadow>
          <capsuleGeometry args={[0.048, 0.25, 4, 8]} />
          <meshStandardMaterial color={jeansColor} roughness={0.9} metalness={0} />
        </mesh>
        
        <mesh position={[0.08, -0.68, 0.02]} castShadow>
          <boxGeometry args={[0.08, 0.08, 0.14]} />
          <meshStandardMaterial color={shoeColor} roughness={0.9} metalness={0} />
        </mesh>
        <mesh position={[-0.08, -0.68, 0.02]} castShadow>
          <boxGeometry args={[0.08, 0.08, 0.14]} />
          <meshStandardMaterial color={shoeColor} roughness={0.9} metalness={0} />
        </mesh>
      </group>
    </group>
  );
}

function RealisticFemaleBody() {
  const skinTone = '#e8c4a8';
  const hairColor = '#2a1a12';
  const topColor = '#d4a0b0';
  const jeansColor = '#2a3a52';
  const shoeColor = '#4a2a3a';

  return (
    <group>
      <mesh position={[0, 0.85, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.32, 0.42, 0.18]} />
        <meshStandardMaterial color={topColor} roughness={0.85} metalness={0} />
      </mesh>
      
      <mesh position={[0, 1.12, 0]} castShadow>
        <boxGeometry args={[0.34, 0.14, 0.16]} />
        <meshStandardMaterial color={topColor} roughness={0.85} metalness={0} />
      </mesh>
      
      <mesh position={[0, 0.58, 0]} castShadow>
        <boxGeometry args={[0.28, 0.14, 0.16]} />
        <meshStandardMaterial color={skinTone} roughness={0.8} metalness={0} />
      </mesh>

      <group position={[0.2, 1.0, 0]}>
        <mesh position={[0.05, 0, 0]} rotation={[0, 0, 0.15]} castShadow>
          <capsuleGeometry args={[0.038, 0.18, 4, 8]} />
          <meshStandardMaterial color={topColor} roughness={0.85} metalness={0} />
        </mesh>
        <mesh position={[0.08, -0.22, 0]} castShadow>
          <capsuleGeometry args={[0.032, 0.16, 4, 8]} />
          <meshStandardMaterial color={skinTone} roughness={0.8} metalness={0} />
        </mesh>
        <mesh position={[0.08, -0.38, 0]} castShadow>
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshStandardMaterial color={skinTone} roughness={0.8} metalness={0} />
        </mesh>
      </group>

      <group position={[-0.2, 1.0, 0]}>
        <mesh position={[-0.05, 0, 0]} rotation={[0, 0, -0.15]} castShadow>
          <capsuleGeometry args={[0.038, 0.18, 4, 8]} />
          <meshStandardMaterial color={topColor} roughness={0.85} metalness={0} />
        </mesh>
        <mesh position={[-0.08, -0.22, 0]} castShadow>
          <capsuleGeometry args={[0.032, 0.16, 4, 8]} />
          <meshStandardMaterial color={skinTone} roughness={0.8} metalness={0} />
        </mesh>
        <mesh position={[-0.08, -0.38, 0]} castShadow>
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshStandardMaterial color={skinTone} roughness={0.8} metalness={0} />
        </mesh>
      </group>

      <mesh position={[0, 0.48, 0]} castShadow>
        <boxGeometry args={[0.3, 0.08, 0.16]} />
        <meshStandardMaterial color={jeansColor} roughness={0.9} metalness={0} />
      </mesh>

      <group position={[0.08, 0.22, 0]}>
        <mesh castShadow>
          <capsuleGeometry args={[0.058, 0.22, 4, 8]} />
          <meshStandardMaterial color={jeansColor} roughness={0.9} metalness={0} />
        </mesh>
        <mesh position={[0, -0.24, 0]} castShadow>
          <capsuleGeometry args={[0.048, 0.2, 4, 8]} />
          <meshStandardMaterial color={jeansColor} roughness={0.9} metalness={0} />
        </mesh>
        <mesh position={[0, -0.42, 0.02]} castShadow>
          <boxGeometry args={[0.07, 0.08, 0.14]} />
          <meshStandardMaterial color={shoeColor} roughness={0.8} metalness={0} />
        </mesh>
      </group>

      <group position={[-0.08, 0.22, 0]}>
        <mesh castShadow>
          <capsuleGeometry args={[0.058, 0.22, 4, 8]} />
          <meshStandardMaterial color={jeansColor} roughness={0.9} metalness={0} />
        </mesh>
        <mesh position={[0, -0.24, 0]} castShadow>
          <capsuleGeometry args={[0.048, 0.2, 4, 8]} />
          <meshStandardMaterial color={jeansColor} roughness={0.9} metalness={0} />
        </mesh>
        <mesh position={[0, -0.42, 0.02]} castShadow>
          <boxGeometry args={[0.07, 0.08, 0.14]} />
          <meshStandardMaterial color={shoeColor} roughness={0.8} metalness={0} />
        </mesh>
      </group>
    </group>
  );
}
