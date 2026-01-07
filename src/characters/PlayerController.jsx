import { useRef, useEffect, useState, useCallback } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { PlayerCharacter } from './PlayerCharacter';

export function PlayerController({ 
  initialPosition = [0, 0, 10],
  onPositionChange,
  onNearBuilding,
  buildings = [],
  gender = 'MALE'
}) {
  const playerRef = useRef();
  const [position, setPosition] = useState(new THREE.Vector3(...initialPosition));
  const [rotation, setRotation] = useState(0);
  const [isMoving, setIsMoving] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const keysPressed = useRef({});
  const velocity = useRef(new THREE.Vector3());

  const WALK_SPEED = 8;
  const RUN_SPEED = 15;
  const FRICTION = 0.85;
  const WORLD_BOUNDS = 95;

  useEffect(() => {
    const handleKeyDown = (e) => {
      keysPressed.current[e.code] = true;
      if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
        setIsRunning(true);
      }
    };

    const handleKeyUp = (e) => {
      keysPressed.current[e.code] = false;
      if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
        setIsRunning(false);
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
    const speed = isRunning ? RUN_SPEED : WALK_SPEED;
    
    let moveX = 0;
    let moveZ = 0;

    if (keys['KeyW'] || keys['ArrowUp']) moveZ -= 1;
    if (keys['KeyS'] || keys['ArrowDown']) moveZ += 1;
    if (keys['KeyA'] || keys['ArrowLeft']) moveX -= 1;
    if (keys['KeyD'] || keys['ArrowRight']) moveX += 1;

    const isCurrentlyMoving = moveX !== 0 || moveZ !== 0;
    setIsMoving(isCurrentlyMoving);

    if (isCurrentlyMoving) {
      const moveAngle = Math.atan2(moveX, moveZ);
      setRotation(moveAngle);

      velocity.current.x += moveX * speed * delta;
      velocity.current.z += moveZ * speed * delta;
    }

    velocity.current.multiplyScalar(FRICTION);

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
  });

  return (
    <group>
      <PlayerCharacter
        position={[position.x, position.y, position.z]}
        rotation={rotation}
        isMoving={isMoving}
        isRunning={isRunning}
        gender={gender}
      />
    </group>
  );
}

export function ThirdPersonCamera({ target, offset = [0, 5, 10] }) {
  const { camera } = useThree();
  const [mouseDown, setMouseDown] = useState(false);
  const cameraAngle = useRef(0);
  const cameraHeight = useRef(5);
  const cameraDistance = useRef(12);

  useEffect(() => {
    const handleMouseDown = (e) => {
      if (e.button === 2) setMouseDown(true);
    };
    const handleMouseUp = (e) => {
      if (e.button === 2) setMouseDown(false);
    };
    const handleMouseMove = (e) => {
      if (mouseDown) {
        cameraAngle.current += e.movementX * 0.005;
        cameraHeight.current = Math.max(2, Math.min(15, cameraHeight.current - e.movementY * 0.05));
      }
    };
    const handleWheel = (e) => {
      cameraDistance.current = Math.max(5, Math.min(25, cameraDistance.current + e.deltaY * 0.01));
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

  useFrame(() => {
    if (!target) return;

    const targetPos = new THREE.Vector3(...target);
    
    const cameraX = targetPos.x + Math.sin(cameraAngle.current) * cameraDistance.current;
    const cameraZ = targetPos.z + Math.cos(cameraAngle.current) * cameraDistance.current;
    const cameraY = targetPos.y + cameraHeight.current;

    camera.position.lerp(new THREE.Vector3(cameraX, cameraY, cameraZ), 0.1);
    
    const lookAtPos = new THREE.Vector3(targetPos.x, targetPos.y + 1.5, targetPos.z);
    camera.lookAt(lookAtPos);
  });

  return null;
}
