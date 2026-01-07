import { useRef, useState, useEffect, useCallback } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { HumanoidCharacter } from './HumanoidCharacter';

const WALK_SPEED = 4;
const RUN_SPEED = 8;
const ACCELERATION = 12;
const DECELERATION = 10;
const ROTATION_SPEED = 8;
const WORLD_BOUNDS = 95;

export function CharacterController({
  initialPosition = [0, 0, 10],
  onPositionChange,
  onNearBuilding,
  buildings = [],
  gender = 'MALE'
}) {
  const [position, setPosition] = useState(() => new THREE.Vector3(...initialPosition));
  const [rotation, setRotation] = useState(0);
  const [targetRotation, setTargetRotation] = useState(0);
  const [animationState, setAnimationState] = useState('idle');
  const [animationTime, setAnimationTime] = useState(0);
  
  const velocity = useRef(new THREE.Vector3());
  const currentSpeed = useRef(0);
  const keysPressed = useRef({});
  const isRunning = useRef(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      keysPressed.current[e.code] = true;
      if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
        isRunning.current = true;
      }
    };

    const handleKeyUp = (e) => {
      keysPressed.current[e.code] = false;
      if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
        isRunning.current = false;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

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
    const keys = keysPressed.current;
    const maxSpeed = isRunning.current ? RUN_SPEED : WALK_SPEED;
    
    let inputX = 0;
    let inputZ = 0;

    if (keys['KeyW'] || keys['ArrowUp']) inputZ = -1;
    if (keys['KeyS'] || keys['ArrowDown']) inputZ = 1;
    if (keys['KeyA'] || keys['ArrowLeft']) inputX = -1;
    if (keys['KeyD'] || keys['ArrowRight']) inputX = 1;

    const hasInput = inputX !== 0 || inputZ !== 0;

    if (hasInput) {
      const inputAngle = Math.atan2(inputX, inputZ);
      setTargetRotation(inputAngle);
      
      currentSpeed.current = Math.min(
        currentSpeed.current + ACCELERATION * delta,
        maxSpeed
      );
    } else {
      currentSpeed.current = Math.max(
        currentSpeed.current - DECELERATION * delta,
        0
      );
    }

    const rotationDiff = targetRotation - rotation;
    let normalizedDiff = rotationDiff;
    while (normalizedDiff > Math.PI) normalizedDiff -= Math.PI * 2;
    while (normalizedDiff < -Math.PI) normalizedDiff += Math.PI * 2;
    
    const newRotation = rotation + normalizedDiff * ROTATION_SPEED * delta;
    setRotation(newRotation);

    if (currentSpeed.current > 0.1) {
      velocity.current.x = Math.sin(rotation) * currentSpeed.current * delta;
      velocity.current.z = Math.cos(rotation) * currentSpeed.current * delta;

      const newPosition = position.clone();
      newPosition.x += velocity.current.x;
      newPosition.z += velocity.current.z;

      newPosition.x = Math.max(-WORLD_BOUNDS, Math.min(WORLD_BOUNDS, newPosition.x));
      newPosition.z = Math.max(-WORLD_BOUNDS, Math.min(WORLD_BOUNDS, newPosition.z));
      newPosition.y = 0;

      setPosition(newPosition);

      if (onPositionChange) {
        onPositionChange([newPosition.x, newPosition.y, newPosition.z]);
      }

      checkBuildingProximity(newPosition);
    }

    let newAnimState = 'idle';
    if (currentSpeed.current > 0.5) {
      newAnimState = currentSpeed.current > WALK_SPEED * 1.2 ? 'run' : 'walk';
    }
    
    if (newAnimState !== animationState) {
      setAnimationState(newAnimState);
    }

    setAnimationTime(prev => prev + delta);
  });

  return (
    <HumanoidCharacter
      position={[position.x, position.y, position.z]}
      rotation={rotation}
      animationState={animationState}
      gender={gender}
      animationTime={animationTime}
    />
  );
}

export function ThirdPersonCamera({ target, offset = [0, 3, 8] }) {
  const { camera } = useThree();
  const [mouseDown, setMouseDown] = useState(false);
  const cameraAngle = useRef(0);
  const cameraHeight = useRef(3.5);
  const cameraDistance = useRef(10);
  const currentCameraPos = useRef(new THREE.Vector3());
  const currentLookAt = useRef(new THREE.Vector3());

  useEffect(() => {
    const handleMouseDown = (e) => {
      if (e.button === 2) setMouseDown(true);
    };
    const handleMouseUp = (e) => {
      if (e.button === 2) setMouseDown(false);
    };
    const handleMouseMove = (e) => {
      if (mouseDown) {
        cameraAngle.current += e.movementX * 0.004;
        cameraHeight.current = Math.max(1.5, Math.min(8, cameraHeight.current - e.movementY * 0.03));
      }
    };
    const handleWheel = (e) => {
      cameraDistance.current = Math.max(4, Math.min(18, cameraDistance.current + e.deltaY * 0.008));
    };
    const handleContextMenu = (e) => e.preventDefault();

    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('wheel', handleWheel);
    window.addEventListener('contextmenu', handleContextMenu);

    return () => {
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('contextmenu', handleContextMenu);
    };
  }, [mouseDown]);

  useFrame((state, delta) => {
    if (!target) return;

    const targetPos = new THREE.Vector3(...target);
    
    const shoulderOffset = 0.5;
    const desiredCameraX = targetPos.x + Math.sin(cameraAngle.current) * cameraDistance.current + shoulderOffset;
    const desiredCameraZ = targetPos.z + Math.cos(cameraAngle.current) * cameraDistance.current;
    const desiredCameraY = targetPos.y + cameraHeight.current;

    const desiredPos = new THREE.Vector3(desiredCameraX, desiredCameraY, desiredCameraZ);
    currentCameraPos.current.lerp(desiredPos, 6 * delta);
    
    camera.position.copy(currentCameraPos.current);
    
    const lookAtTarget = new THREE.Vector3(targetPos.x, targetPos.y + 1.4, targetPos.z);
    currentLookAt.current.lerp(lookAtTarget, 8 * delta);
    camera.lookAt(currentLookAt.current);
  });

  return null;
}
