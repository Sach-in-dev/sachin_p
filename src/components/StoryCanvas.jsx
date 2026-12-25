import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sparkles, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function ArchitecturalCore({ scrollProgress, interactive }) {
  const groupRef = useRef();
  const outerRingRef = useRef();
  const innerRingRef = useRef();
  const coreMatRef = useRef();
  const { pointer } = useThree();

  const copperColor = useMemo(() => new THREE.Color('#e08d58'), []);
  const cyanColor = useMemo(() => new THREE.Color('#7dd3fc'), []);
  const emeraldColor = useMemo(() => new THREE.Color('#6ee7b7'), []);
  const targetColor = useMemo(() => new THREE.Color('#e08d58'), []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const p = scrollProgress.current;

    if (groupRef.current) {
      // Shift 3D centerpiece smoothly across chapters
      const targetX = p < 0.18 ? 1.85 : p < 0.45 ? -1.9 : p < 0.72 ? 1.95 : 0;
      const targetY = Math.sin(p * Math.PI * 2) * 0.35;
      const targetZ = p > 0.82 ? 0.6 : 0;

      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, delta * 2.2);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, delta * 2.2);
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, delta * 2.2);

      if (!interactive) {
        groupRef.current.rotation.y += delta * (0.22 + p * 0.3);
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          pointer.y * 0.25 + p * 0.8,
          delta * 2.5
        );
        groupRef.current.rotation.z = THREE.MathUtils.lerp(
          groupRef.current.rotation.z,
          -pointer.x * 0.2,
          delta * 2.5
        );
      }
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.25 + p * Math.PI;
      outerRingRef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.4) * 0.15;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.y = -t * 0.35 - p * Math.PI * 1.5;
      innerRingRef.current.rotation.z = Math.PI / 4;
    }

    if (coreMatRef.current) {
      if (p < 0.33) {
        targetColor.copy(copperColor).lerp(cyanColor, p / 0.33);
      } else if (p < 0.66) {
        targetColor.copy(cyanColor).lerp(emeraldColor, (p - 0.33) / 0.33);
      } else {
        targetColor.copy(emeraldColor).lerp(copperColor, (p - 0.66) / 0.34);
      }
      coreMatRef.current.color.lerp(targetColor, delta * 3);
      coreMatRef.current.distort = 0.28 + Math.sin(t * 0.8) * 0.08 + p * 0.14;
    }
  });

  return (
    <group ref={groupRef} position={[1.85, 0, 0]}>
      <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.7}>
        {/* Primary Sculpted Neural Core */}
        <mesh castShadow>
          <icosahedronGeometry args={[1.15, 4]} />
          <MeshDistortMaterial
            ref={coreMatRef}
            color="#e08d58"
            roughness={0.22}
            metalness={0.85}
            distort={0.32}
            speed={2}
            wireframe={false}
          />
        </mesh>

        {/* Architectural Wireframe Cage */}
        <mesh scale={1.34}>
          <icosahedronGeometry args={[1.15, 1]} />
          <meshStandardMaterial
            color="#f4efe6"
            wireframe
            transparent
            opacity={0.14}
            roughness={0.4}
            metalness={0.9}
          />
        </mesh>

        {/* Orbiting Gyroscope Rings */}
        <mesh ref={outerRingRef}>
          <torusGeometry args={[2.05, 0.016, 16, 120]} />
          <meshStandardMaterial color="#e08d58" emissive="#e08d58" emissiveIntensity={0.55} roughness={0.2} />
        </mesh>

        <mesh ref={innerRingRef}>
          <torusGeometry args={[1.72, 0.012, 16, 100]} />
          <meshStandardMaterial color="#7dd3fc" emissive="#7dd3fc" emissiveIntensity={0.45} roughness={0.2} />
        </mesh>

        {/* Orbiting Satellite Nodes */}
        {[0, 1, 2, 3].map((idx) => {
          const angle = (idx * Math.PI) / 2;
          return (
            <mesh key={idx} position={[Math.cos(angle) * 2.05, Math.sin(angle) * 0.6, Math.sin(angle) * 2.05]}>
              <octahedronGeometry args={[0.08, 0]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? '#e08d58' : '#7dd3fc'}
                emissive={idx % 2 === 0 ? '#e08d58' : '#7dd3fc'}
                emissiveIntensity={0.9}
              />
            </mesh>
          );
        })}
      </Float>
    </group>
  );
}

function AmbientField() {
  return (
    <>
      <Sparkles count={110} scale={12} size={1.6} speed={0.3} opacity={0.45} color="#e08d58" />
      <Sparkles count={70} scale={14} size={1.2} speed={0.2} opacity={0.3} color="#7dd3fc" />
    </>
  );
}

export default function StoryCanvas({ scrollProgress, interactive }) {
  return (
    <div className={`canvas-backdrop ${interactive ? 'interactive' : ''}`} aria-hidden={!interactive}>
      <Canvas
        camera={{ position: [0, 0, 6.2], fov: 46 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={['#0a0908']} />
        <fog attach="fog" args={['#0a0908', 6, 16]} />

        <ambientLight intensity={0.45} />
        <directionalLight position={[5, 5, 5]} intensity={1.8} color="#f4efe6" />
        <pointLight position={[-4, -3, 3]} intensity={1.6} color="#e08d58" />
        <pointLight position={[4, 2, -2]} intensity={1.3} color="#7dd3fc" />

        <ArchitecturalCore scrollProgress={scrollProgress} interactive={interactive} />
        <AmbientField />

        {interactive && <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.6} />}
      </Canvas>
    </div>
  );
}
