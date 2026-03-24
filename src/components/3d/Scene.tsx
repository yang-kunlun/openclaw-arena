import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { 
  OrbitControls, 
  Environment,
  Grid,
  Stars
} from '@react-three/drei';
import * as THREE from 'three';
import { Agent } from './Agent';
import { useAgentStore } from '@/stores/agentStore';

// Floating particles component
function Particles() {
  const points = useRef<THREE.Points>(null);
  
  const particleCount = 200;
  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 40;
      pos[i * 3 + 1] = Math.random() * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 40;
    }
    return pos;
  }, []);
  
  const colors = useMemo(() => {
    const cols = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const color = new THREE.Color();
      color.setHSL(Math.random() * 0.2 + 0.7, 0.8, 0.6);
      cols[i * 3] = color.r;
      cols[i * 3 + 1] = color.g;
      cols[i * 3 + 2] = color.b;
    }
    return cols;
  }, []);
  
  useFrame(() => {
    if (points.current) {
      const positions = points.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3 + 1] += 0.01;
        if (positions[i * 3 + 1] > 20) {
          positions[i * 3 + 1] = 0;
        }
      }
      points.current.geometry.attributes.position.needsUpdate = true;
    }
  });
  
  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        vertexColors
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Main platform
function Platform() {
  return (
    <group>
      {/* Main hexagonal platform */}
      <mesh position={[0, 0.5, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[8, 9, 1, 6]} />
        <meshStandardMaterial
          color="#1e1e28"
          roughness={0.7}
          metalness={0.3}
        />
      </mesh>
      
      {/* Glowing ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 1.01, 0]}>
        <ringGeometry args={[8.5, 9, 6]} />
        <meshBasicMaterial
          color="#6366f1"
          side={THREE.DoubleSide}
          transparent
          opacity={0.5}
        />
      </mesh>
      
      {/* Inner platform details */}
      <mesh position={[0, 1.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3, 3.2, 32]} />
        <meshBasicMaterial
          color="#6366f1"
          transparent
          opacity={0.3}
        />
      </mesh>
    </group>
  );
}

// Scene content
function SceneContent() {
  const agents = useAgentStore((state) => state.agents);
  
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.6} color="#404050" />
      <directionalLight
        position={[10, 20, 10]}
        intensity={1.2}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={0.5}
        shadow-camera-far={50}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
      />
      <directionalLight
        position={[-10, 10, -10]}
        intensity={0.4}
        color="#6366f1"
      />
      
      {/* Environment */}
      <Environment preset="city" />
      
      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial
          color="#0d0d12"
          roughness={0.9}
          metalness={0.1}
        />
      </mesh>
      
      {/* Grid */}
      <Grid
        position={[0, 0, 0]}
        args={[40, 40]}
        cellSize={1}
        cellThickness={0.5}
        cellColor="#2a2a35"
        sectionSize={5}
        sectionThickness={1}
        sectionColor="#6366f1"
        fadeDistance={40}
        fadeStrength={1}
        infiniteGrid
      />
      
      {/* Platform */}
      <Platform />
      
      {/* Agents */}
      {agents.map((agent) => (
        <Agent key={agent.id} data={agent} />
      ))}
      
      {/* Particles */}
      <Particles />
      
      {/* Stars background */}
      <Stars
        radius={50}
        depth={50}
        count={500}
        factor={4}
        saturation={0.5}
        fade
      />
      
      {/* Controls */}
      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        minDistance={10}
        maxDistance={50}
        maxPolarAngle={Math.PI / 2.2}
        minPolarAngle={Math.PI / 4}
      />
    </>
  );
}

export function Scene() {
  return (
    <div className="absolute inset-0">
      <Canvas
        camera={{ position: [15, 12, 15], fov: 60 }}
        shadows
        gl={{ 
          antialias: true, 
          alpha: true,
          powerPreference: 'high-performance'
        }}
        dpr={[1, 2]}
      >
        <color attach="background" args={['#0d0d12']} />
        <fog attach="fog" args={['#0d0d12', 30, 80]} />
        <SceneContent />
      </Canvas>
    </div>
  );
}
