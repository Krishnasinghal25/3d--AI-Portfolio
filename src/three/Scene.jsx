import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import { AdaptiveDpr, PerformanceMonitor } from '@react-three/drei';
import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import Core from './Core';
import Satellites from './Satellites';
import { useStore } from '../store';
import { useReducedMotion } from '../hooks/useReducedMotion';

// Wraps core + satellites. Direct "grab-and-drag": while the hand is an open
// palm or fist, MOVING it turns the whole system by that movement (any state).
// Otherwise it eases to a gentle idle spin.
function SceneRig({ children }) {
  const rig = useRef();
  const vel = useRef({ x: 0, y: 0 });
  const last = useRef(null);
  useFrame((state, delta) => {
    if (!rig.current) return;
    const g = useStore.getState().gesture;
    const dragging = g.active && (g.name === 'rotate' || g.name === 'grab');
    if (dragging) {
      if (last.current) {
        // movement since last frame -> rotation impulse (grab & turn)
        vel.current.y += ((g.x - last.current.x) * 9 - vel.current.y) * 0.4;
        vel.current.x += ((g.y - last.current.y) * 9 - vel.current.x) * 0.4;
      }
      last.current = { x: g.x, y: g.y };
    } else {
      last.current = null;
      // ease toward a gentle idle spin, damping any leftover momentum
      vel.current.y += (0.12 - vel.current.y) * 0.03;
      vel.current.x += (0 - vel.current.x) * 0.06;
    }
    rig.current.rotation.y += vel.current.y * delta;
    rig.current.rotation.x += vel.current.x * delta;
  });
  return <group ref={rig}>{children}</group>;
}

// Rotating wireframe icosahedron + inner emissive nucleus inside the particles.
function InnerGeo() {
  const wire = useRef();
  const activePanel = useStore((s) => s.activePanel);
  useFrame((state, delta) => {
    if (!wire.current) return;
    wire.current.rotation.y += delta * 0.25;
    wire.current.rotation.x += delta * 0.12;
    const target = activePanel ? 0.5 : 1;
    wire.current.scale.setScalar(
      wire.current.scale.x + (target - wire.current.scale.x) * Math.min(delta * 3, 1)
    );
  });
  return (
    <group ref={wire}>
      <mesh>
        <icosahedronGeometry args={[0.8, 1]} />
        <meshBasicMaterial color="#8b5cf6" wireframe transparent opacity={0.35} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.32, 2]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={2.2}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

export default function Scene() {
  const reduced = useReducedMotion();
  const [dpr, setDpr] = useState(1.5);

  return (
    <Canvas
      className="!fixed inset-0"
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={dpr}
      gl={{ antialias: true, alpha: true }}
    >
      <PerformanceMonitor
        onDecline={() => setDpr(1)}
        onIncline={() => setDpr(Math.min(dpr + 0.25, 2))}
      />
      <AdaptiveDpr pixelated />
      <ambientLight intensity={0.6} />
      <pointLight position={[4, 4, 4]} intensity={30} color="#8b5cf6" />
      <Suspense fallback={null}>
        <SceneRig>
          <Core reduced={reduced} count={reduced ? 1400 : 2600} />
          <InnerGeo />
          {!reduced && <Satellites />}
        </SceneRig>
      </Suspense>
      {!reduced && (
        <EffectComposer>
          <Bloom
            intensity={1.1}
            luminanceThreshold={0.15}
            luminanceSmoothing={0.9}
            mipmapBlur
          />
          <Vignette eskil={false} offset={0.2} darkness={0.9} />
        </EffectComposer>
      )}
    </Canvas>
  );
}
