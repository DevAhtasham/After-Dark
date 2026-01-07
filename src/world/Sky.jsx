import { useMemo } from 'react';
import { Sky as DreiSky } from '@react-three/drei';

export function DynamicSky({ timeOfDay = 12 }) {
  const sunPosition = useMemo(() => {
    const angle = ((timeOfDay - 6) / 24) * Math.PI * 2;
    const x = Math.cos(angle) * 100;
    const y = Math.sin(angle) * 100;
    return [x, Math.max(y, -20), 50];
  }, [timeOfDay]);

  const isNight = timeOfDay < 6 || timeOfDay > 20;
  const isDusk = (timeOfDay >= 17 && timeOfDay <= 20) || (timeOfDay >= 5 && timeOfDay <= 7);

  return (
    <>
      <DreiSky
        distance={450000}
        sunPosition={sunPosition}
        inclination={0.5}
        azimuth={0.25}
        mieCoefficient={isDusk ? 0.008 : 0.005}
        mieDirectionalG={0.7}
        rayleigh={isDusk ? 1.5 : isNight ? 0.1 : 0.8}
        turbidity={8}
      />
      
      {isNight && <Stars />}
      {isNight && <Moon timeOfDay={timeOfDay} />}
    </>
  );
}

const STAR_POSITIONS = (() => {
  const positions = new Float32Array(500 * 3);
  for (let i = 0; i < 500; i++) {
    const theta = (i * 2.399) % (Math.PI * 2);
    const phi = Math.acos(1 - 2 * (i / 500));
    const radius = 350;
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = Math.abs(radius * Math.cos(phi));
    positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
  }
  return positions;
})();

export function Stars() {
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={500}
          array={STAR_POSITIONS}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial 
        size={1.2} 
        color="#ffffff" 
        transparent 
        opacity={0.8}
        sizeAttenuation={false}
      />
    </points>
  );
}

export function Moon({ timeOfDay }) {
  const moonPosition = useMemo(() => {
    const angle = ((timeOfDay + 12 - 6) / 24) * Math.PI * 2;
    const x = Math.cos(angle) * 150;
    const y = Math.sin(angle) * 150;
    return [x, Math.max(y, 20), -100];
  }, [timeOfDay]);

  return (
    <group position={moonPosition}>
      <mesh>
        <sphereGeometry args={[10, 16, 16]} />
        <meshStandardMaterial 
          color="#f5f5dc"
          emissive="#e8e8d0"
          emissiveIntensity={0.2}
          roughness={0.9}
          metalness={0}
        />
      </mesh>
    </group>
  );
}

const CLOUD_DATA = [
  { pos: [-100, 60, -50], scale: 1.5 },
  { pos: [50, 55, -80], scale: 2 },
  { pos: [-30, 65, 100], scale: 1.8 },
  { pos: [120, 58, 30], scale: 1.3 },
  { pos: [-80, 62, 60], scale: 1.6 },
  { pos: [80, 70, -100], scale: 2.2 },
];

export function Clouds() {
  return (
    <group>
      {CLOUD_DATA.map((cloud, i) => (
        <Cloud key={i} position={cloud.pos} scale={cloud.scale} />
      ))}
    </group>
  );
}

function Cloud({ position, scale }) {
  return (
    <group position={position} scale={[scale, scale, scale]}>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[5, 8, 8]} />
        <meshStandardMaterial color="#ffffff" transparent opacity={0.85} roughness={1} metalness={0} />
      </mesh>
      <mesh position={[4, -1, 0]}>
        <sphereGeometry args={[4, 8, 8]} />
        <meshStandardMaterial color="#ffffff" transparent opacity={0.85} roughness={1} metalness={0} />
      </mesh>
      <mesh position={[-4, -0.5, 0]}>
        <sphereGeometry args={[4.5, 8, 8]} />
        <meshStandardMaterial color="#ffffff" transparent opacity={0.85} roughness={1} metalness={0} />
      </mesh>
    </group>
  );
}

export function Lighting({ timeOfDay = 12 }) {
  const isNight = timeOfDay < 6 || timeOfDay > 20;
  const isDusk = (timeOfDay >= 17 && timeOfDay <= 20) || (timeOfDay >= 5 && timeOfDay <= 7);

  const sunAngle = ((timeOfDay - 6) / 24) * Math.PI * 2;
  const sunX = Math.cos(sunAngle) * 50;
  const sunY = Math.max(Math.sin(sunAngle) * 50, 10);

  return (
    <>
      <ambientLight 
        intensity={isNight ? 0.15 : isDusk ? 0.35 : 0.4} 
        color={isNight ? '#1a1a3a' : isDusk ? '#ffd4a0' : '#ffffff'}
      />
      
      <hemisphereLight 
        intensity={isNight ? 0.1 : 0.4}
        color={isNight ? '#1a1a4a' : '#87ceeb'}
        groundColor={isNight ? '#0a0a1a' : '#3a5a3a'}
      />
      
      {!isNight && (
        <directionalLight
          position={[sunX, sunY, 30]}
          intensity={isDusk ? 0.6 : 1.0}
          color={isDusk ? '#ffaa66' : '#fffaf0'}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-camera-far={150}
          shadow-camera-left={-60}
          shadow-camera-right={60}
          shadow-camera-top={60}
          shadow-camera-bottom={-60}
          shadow-bias={-0.0005}
        />
      )}
      
      {isNight && (
        <directionalLight
          position={[30, 30, 30]}
          intensity={0.15}
          color="#6688bb"
        />
      )}
    </>
  );
}
