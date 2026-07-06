import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useStore } from '../store';

// A breathing particle sphere. Particles start scattered on a large shell and
// converge to a sphere (boot assembly), then idle-breathe and track the cursor.
export default function Core({ count = 2600, reduced = false }) {
  const points = useRef();
  const material = useRef();
  const setReady = useStore((s) => s.setReady);
  const activePanel = useStore((s) => s.activePanel);

  // target sphere positions + scattered start positions
  const { positions, targets, starts } = useMemo(() => {
    const targets = new Float32Array(count * 3);
    const starts = new Float32Array(count * 3);
    const positions = new Float32Array(count * 3);
    const R = 1.35;
    for (let i = 0; i < count; i++) {
      // Fibonacci sphere for even distribution
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const x = Math.sin(phi) * Math.cos(theta);
      const y = Math.sin(phi) * Math.sin(theta);
      const z = Math.cos(phi);
      targets[i * 3] = x * R;
      targets[i * 3 + 1] = y * R;
      targets[i * 3 + 2] = z * R;
      // scattered start on a larger noisy shell
      const s = 3.2 + (i % 7) * 0.15;
      starts[i * 3] = x * s + (theta % 1) - 0.5;
      starts[i * 3 + 1] = y * s + (phi % 1) - 0.5;
      starts[i * 3 + 2] = z * s;
      // begin at start
      positions[i * 3] = reduced ? x * R : starts[i * 3];
      positions[i * 3 + 1] = reduced ? y * R : starts[i * 3 + 1];
      positions[i * 3 + 2] = reduced ? z * R : starts[i * 3 + 2];
    }
    return { positions, targets, starts };
  }, [count, reduced]);

  const t0 = useRef(null);
  const expand = useRef(0); // 0 = complete sphere, 1 = fully expanded cloud
  const eTarget = useRef(0);

  useFrame((state, delta) => {
    if (!points.current) return;
    const time = state.clock.elapsedTime;
    if (t0.current === null) t0.current = time;
    const elapsed = time - t0.current;

    const arr = points.current.geometry.attributes.position.array;
    // assembly progress over ~1.8s, expo-out
    const p = reduced ? 1 : Math.min(elapsed / 1.8, 1);
    const ease = 1 - Math.pow(1 - p, 4);
    if (p >= 1 && !useStore.getState().ready) setReady(true);

    // breathing + slight collapse when a panel is open (core "recedes")
    const breathe = 1 + Math.sin(time * 0.9) * 0.02;
    const focusScale = activePanel ? 0.72 : 1;
    const scale = breathe * focusScale;

    // Hand openness continuously morphs the dots: fist (0) => complete sphere,
    // open hand (1) => fully expanded cloud. Only the whole-hand poses
    // (open / fist) change the target; other poses hold the current state.
    const g = useStore.getState().gesture;
    if (g.active && !activePanel) {
      if (g.name === 'rotate' || g.name === 'grab') {
        eTarget.current = g.openness;
      }
    } else if (!g.active) {
      eTarget.current = 0; // no hand -> settle back to the sphere
    }
    expand.current += (eTarget.current - expand.current) * Math.min(delta * 4, 1);
    const e = expand.current;

    for (let i = 0; i < count; i++) {
      const ix = i * 3;
      const tx = targets[ix] * scale;
      const ty = targets[ix + 1] * scale;
      const tz = targets[ix + 2] * scale;
      if (p < 1) {
        arr[ix] = starts[ix] + (tx - starts[ix]) * ease;
        arr[ix + 1] = starts[ix + 1] + (ty - starts[ix + 1]) * ease;
        arr[ix + 2] = starts[ix + 2] + (tz - starts[ix + 2]) * ease;
      } else {
        // blend sphere -> scattered shell by openness e (0..1)
        const dx = tx + (starts[ix] - tx) * e;
        const dy = ty + (starts[ix + 1] - ty) * e;
        const dz = tz + (starts[ix + 2] - tz) * e;
        const k = Math.min(delta * 3.5, 1);
        arr[ix] += (dx - arr[ix]) * k;
        arr[ix + 1] += (dy - arr[ix + 1]) * k;
        arr[ix + 2] += (dz - arr[ix + 2]) * k;
      }
    }
    points.current.geometry.attributes.position.needsUpdate = true;

    // particles grow slightly brighter/larger as they expand
    if (material.current) {
      material.current.size = 0.028 * (1 + e * 0.7);
    }

    // gentle self-spin + cursor parallax (whole-system gesture rotation is
    // handled by the SceneRig so satellites move together with the core)
    const px = state.pointer.x;
    const py = state.pointer.y;
    points.current.rotation.y += delta * 0.06;
    points.current.rotation.x += (py * 0.2 - points.current.rotation.x) * 0.05;

    if (material.current) {
      material.current.opacity = 0.55 + Math.sin(time * 1.4) * 0.08;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        ref={material}
        size={0.028}
        color={new THREE.Color('#22d3ee')}
        transparent
        opacity={0.6}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}
