import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Line, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function NeuralHelixSculpture({ scrollProgress }) {
  const groupRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();
  const { pointer, size } = useThree();
  const isMobile = size.width < 768;

  // Build intertwined double-helix strands and cross-rungs
  const { strandA, strandB, rungs } = useMemo(() => {
    const a = [];
    const b = [];
    const cross = [];
    const steps = 44;
    const height = 4.6;
    const radius = 0.85;
    const turns = 2.4;

    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const angle = t * Math.PI * 2 * turns;
      const y = (t - 0.5) * height;

      const ptA = [Math.cos(angle) * radius, y, Math.sin(angle) * radius];
      const ptB = [Math.cos(angle + Math.PI) * radius, y, Math.sin(angle + Math.PI) * radius];

      a.push(ptA);
      b.push(ptB);

      if (i % 3 === 0) {
        cross.push([ptA, ptB]);
      }
    }
    return { strandA: a, strandB: b, rungs: cross };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const p = scrollProgress.current;

    if (groupRef.current) {
      const targetX = isMobile ? 0 : p < 0.18 ? 2.25 : p < 0.45 ? -2.2 : p < 0.72 ? 2.2 : 0;
      const targetY = isMobile ? 0.35 : Math.sin(p * Math.PI * 2) * 0.25;
      const targetZ = isMobile ? -1.4 : p > 0.82 ? 0.35 : 0;
      const targetScale = isMobile ? 0.65 : 1;

      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, delta * 2.2);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, delta * 2.2);
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, delta * 2.2);
      groupRef.current.scale.setScalar(THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, delta * 2.5));

      groupRef.current.rotation.y += delta * (0.28 + p * 0.3);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        pointer.y * 0.22 + 0.15,
        delta * 2.5
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        -pointer.x * 0.2 - 0.18,
        delta * 2.5
      );
    }

    if (ring1Ref.current) ring1Ref.current.rotation.z = t * 0.35;
    if (ring2Ref.current) ring2Ref.current.rotation.x = -t * 0.28 + Math.PI / 3;
    if (ring3Ref.current) ring3Ref.current.rotation.y = t * 0.4;
  });

  return (
    <group ref={groupRef} position={[2.25, 0, 0]}>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.45}>
        {/* Twin Helix Ribbons */}
        <Line points={strandA} color="#c45d28" lineWidth={2.2} transparent opacity={0.85} />
        <Line points={strandB} color="#0e7490" lineWidth={2.2} transparent opacity={0.85} />

        {/* Base-Pair Connections & Nodes */}
        {rungs.map((pair, idx) => (
          <group key={idx}>
            <Line points={pair} color="#151311" lineWidth={0.9} transparent opacity={0.22} />
            <mesh position={pair[0]}>
              <sphereGeometry args={[0.075, 16, 16]} />
              <meshPhysicalMaterial color="#c45d28" roughness={0.2} metalness={0.4} clearcoat={0.9} />
            </mesh>
            <mesh position={pair[1]}>
              <sphereGeometry args={[0.075, 16, 16]} />
              <meshPhysicalMaterial color="#0e7490" roughness={0.2} metalness={0.4} clearcoat={0.9} />
            </mesh>
          </group>
        ))}

        {/* Precision Kinetic Astrolabe Rings */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 2.3, 0, 0]}>
          <torusGeometry args={[1.65, 0.014, 16, 120]} />
          <meshStandardMaterial color="#c45d28" transparent opacity={0.5} roughness={0.3} />
        </mesh>

        <mesh ref={ring2Ref} rotation={[Math.PI / 3, Math.PI / 4, 0]}>
          <torusGeometry args={[1.95, 0.012, 16, 120]} />
          <meshStandardMaterial color="#0e7490" transparent opacity={0.42} roughness={0.3} />
        </mesh>

        <mesh ref={ring3Ref} rotation={[0, Math.PI / 5, Math.PI / 3]}>
          <torusGeometry args={[2.25, 0.01, 16, 120]} />
          <meshStandardMaterial color="#047857" transparent opacity={0.3} roughness={0.3} />
        </mesh>
      </Float>
    </group>
  );
}

export default function StoryCanvas({ scrollProgress }) {
  return (
    <div className="canvas-backdrop" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0.2, 6.6], fov: 46 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={['#f7f4ee']} />
        <fog attach="fog" args={['#f7f4ee', 7.5, 17]} />

        <ambientLight intensity={1.35} />
        <directionalLight position={[4, 6, 7]} intensity={2.0} color="#fffaf2" />
        <pointLight position={[-3, 2, 5]} intensity={1.4} color="#c45d28" />
        <pointLight position={[4, -2, 4]} intensity={1.2} color="#0e7490" />

        <NeuralHelixSculpture scrollProgress={scrollProgress} />

        <Sparkles count={65} scale={12} size={1.6} speed={0.22} opacity={0.3} color="#c45d28" />
        <Sparkles count={45} scale={13} size={1.3} speed={0.18} opacity={0.26} color="#0e7490" />
      </Canvas>
    </div>
  );
}
