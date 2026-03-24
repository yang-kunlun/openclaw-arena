import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Billboard } from '@react-three/drei';
import * as THREE from 'three';
import { useAgentStore } from '@/stores/agentStore';
import type { Agent as AgentType } from '@/types';

interface AgentProps {
  data: AgentType;
}

export function Agent({ data }: AgentProps) {
  const groupRef = useRef<THREE.Group>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const selectAgent = useAgentStore((state) => state.selectAgent);
  const selectedAgent = useAgentStore((state) => state.selectedAgent);
  
  const isSelected = selectedAgent?.id === data.id;
  
  // Floating animation
  useFrame((state) => {
    if (groupRef.current) {
      const time = state.clock.getElapsedTime();
      groupRef.current.position.y = Math.sin(time * 2 + data.phase) * 0.15;
    }
    
    // Glow pulse animation
    if (glowRef.current) {
      const time = state.clock.getElapsedTime();
      const material = glowRef.current.material as THREE.MeshBasicMaterial;
      material.opacity = 0.4 + Math.sin(time * 3 + data.phase) * 0.2;
    }
  });
  
  // Status color
  const getStatusColor = () => {
    switch (data.status) {
      case 'idle': return '#10b981';
      case 'working': return '#f59e0b';
      case 'busy': return '#f43f5e';
      case 'offline': return '#5c5c6e';
      default: return data.themeColor;
    }
  };
  
  const statusColor = getStatusColor();
  
  return (
    <group
      ref={groupRef}
      position={data.position}
      onClick={(e) => {
        e.stopPropagation();
        selectAgent(data);
      }}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Base platform */}
      <mesh position={[0, 1.15, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.2, 1.4, 0.3, 8]} />
        <meshStandardMaterial 
          color="#252532" 
          roughness={0.5} 
          metalness={0.5} 
        />
      </mesh>
      
      {/* Glow ring */}
      <mesh 
        ref={glowRef}
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, 1.31, 0]}
      >
        <ringGeometry args={[1.3, 1.5, 16]} />
        <meshBasicMaterial
          color={statusColor}
          transparent
          opacity={0.6}
          side={THREE.DoubleSide}
        />
      </mesh>
      
      {/* Agent body */}
      <mesh position={[0, 2, 0]} castShadow>
        <boxGeometry args={[0.8, 1.2, 0.5]} />
        <meshStandardMaterial
          color={data.themeColor}
          emissive={data.themeColor}
          emissiveIntensity={0.2}
          roughness={0.4}
          metalness={0.6}
        />
      </mesh>
      
      {/* Head */}
      <mesh position={[0, 2.9, 0]} castShadow>
        <boxGeometry args={[0.6, 0.6, 0.6]} />
        <meshStandardMaterial 
          color="#353542" 
          roughness={0.3} 
          metalness={0.7} 
        />
      </mesh>
      
      {/* Eyes */}
      <mesh position={[-0.15, 2.95, 0.28]}>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0.15, 2.95, 0.28]}>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      
      {/* Shoulder pads */}
      <mesh position={[-0.6, 2.5, 0]} castShadow>
        <boxGeometry args={[0.4, 0.2, 0.3]} />
        <meshStandardMaterial
          color={data.themeColor}
          roughness={0.3}
          metalness={0.8}
        />
      </mesh>
      <mesh position={[0.6, 2.5, 0]} castShadow>
        <boxGeometry args={[0.4, 0.2, 0.3]} />
        <meshStandardMaterial
          color={data.themeColor}
          roughness={0.3}
          metalness={0.8}
        />
      </mesh>
      
      {/* Selection ring */}
      {isSelected && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.1, 0]}>
          <ringGeometry args={[2, 2.2, 32]} />
          <meshBasicMaterial 
            color="#6366f1" 
            transparent 
            opacity={0.8} 
          />
        </mesh>
      )}
      
      {/* Hover effect */}
      {hovered && !isSelected && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.1, 0]}>
          <ringGeometry args={[1.8, 2, 32]} />
          <meshBasicMaterial 
            color={data.themeColor} 
            transparent 
            opacity={0.5} 
          />
        </mesh>
      )}
      
      {/* Floating label */}
      <Billboard position={[0, 3.8, 0]}>
        <Html center distanceFactor={10}>
          <div className="agent-label">
            <span className="name">{data.name}</span>
            <span className="status" style={{ color: statusColor }}>
              {data.status === 'idle' && '空闲'}
              {data.status === 'working' && '工作中'}
              {data.status === 'busy' && '忙碌'}
              {data.status === 'offline' && '离线'}
            </span>
          </div>
        </Html>
      </Billboard>
      
      {/* Level indicator */}
      <Billboard position={[0, 3.3, 0]}>
        <Html center distanceFactor={10}>
          <div 
            className="px-2 py-0.5 rounded text-xs font-bold"
            style={{ 
              backgroundColor: data.themeColor,
              color: '#fff',
              boxShadow: `0 0 10px ${data.themeColor}40`
            }}
          >
            Lv.{data.level}
          </div>
        </Html>
      </Billboard>
    </group>
  );
}
