import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Background objects revolving around the core: small glowing shards on tilted
// orbits + two thin rings + a faint distant dust shell. Part of the SceneRig,
// so they inherit hand-gesture rotation/zoom automatically.
function Shard({ radius, speed, tilt, phase, color, size }) {
  const ref = useRef();
  useFrame((state) => {
    const t = state.clock.elapsedTime * speed + phase;
    const x = Math.cos(t) * radius;
    const z = Math.sin(t) * radius;
    const y = Math.sin(t * 1.3) * radius * 0.25;
    if (ref.current) {
      ref.current.position.set(x, y, z);
      ref.current.rotation.x += 0.02;
      ref.current.rotation.y += 0.03;
    }
  });
  return (
    <group rotation={[tilt, 0, 0]}>
      <mesh ref={ref}>
        <octahedronGeometry args={[size, 0]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1.6}
          roughness={0.3}
        />
      </mesh>
    </group>
  );
}

function Ring({ radius, tilt, color }) {
  return (
    <mesh rotation={[tilt, 0, 0]}>
      <torusGeometry args={[radius, 0.006, 12, 120]} />
      <meshBasicMaterial color={color} transparent opacity={0.35} />
    </mesh>
  );
}

function DustShell({ count = 400 }) {
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 3.4 + (i % 5) * 0.12;
      arr[i * 3] = Math.sin(phi) * Math.cos(theta) * r;
      arr[i * 3 + 1] = Math.sin(phi) * Math.sin(theta) * r;
      arr[i * 3 + 2] = Math.cos(phi) * r;
    }
    return arr;
  }, [count]);
  const ref = useRef();
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y -= delta * 0.02;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#8b5cf6"
        transparent
        opacity={0.35}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function Satellites() {
  const shards = useMemo(
    () => [
      { radius: 2.0, speed: 0.5, tilt: 0.3, phase: 0, color: '#22d3ee', size: 0.09 },
      { radius: 2.3, speed: -0.4, tilt: -0.5, phase: 2, color: '#8b5cf6', size: 0.11 },
      { radius: 2.6, speed: 0.35, tilt: 0.8, phase: 4, color: '#fbbf24', size: 0.08 },
      { radius: 1.85, speed: -0.6, tilt: 1.1, phase: 1, color: '#22d3ee', size: 0.07 },
      { radius: 2.9, speed: 0.28, tilt: -0.3, phase: 3, color: '#34d399', size: 0.1 },
      { radius: 2.15, speed: 0.45, tilt: -1.0, phase: 5, color: '#8b5cf6', size: 0.06 },
    ],
    []
  );
  return (
    <group>
      <Ring radius={2.0} tilt={0.3} color="#22d3ee" />
      <Ring radius={2.6} tilt={-0.5} color="#8b5cf6" />
      {shards.map((s, i) => (
        <Shard key={i} {...s} />
      ))}
      <DustShell />
    </group>
  );
}
