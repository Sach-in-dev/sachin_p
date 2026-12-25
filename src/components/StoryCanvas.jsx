import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Sparkles, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function KineticWaveTerrain({ scrollProgress }) {
  const meshRef = useRef();
  const { pointer } = useThree();

  const { geometry, basePositions } = useMemo(() => {
    const geo = new THREE.PlaneGeometry(18, 12, 56, 36);
    const pos = geo.attributes.position.array.slice();
    return { geometry: geo, basePositions: pos };
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    const p = scrollProgress.current;
    const posAttr = meshRef.current.geometry.attributes.position;
    const arr = posAttr.array;

    for (let i = 0; i < arr.length; i += 3) {
      const x = basePositions[i];
      const y = basePositions[i + 1];
      const wave1 = Math.sin(x * 0.55 + t * 0.75 + p * 4.0) * 0.35;
      const wave2 = Math.cos(y * 0.65 - t * 0.55) * 0.25;
      const ripple = Math.sin((x - pointer.x * 3) * 0.9 + (y - pointer.y * 2) * 0.9) * 0.12;
      arr[i + 2] = wave1 + wave2 + ripple;
    }
    posAttr.needsUpdate = true;
  });

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      position={[0, -2.1, -2.8]}
      rotation={[-Math.PI / 2.6, 0, 0]}
    >
      <meshStandardMaterial
        color="#c45d28"
        wireframe
        transparent
        opacity={0.18}
        roughness={0.5}
      />
    </mesh>
  );
}

function SculptedStudioPiece({ scrollProgress, interactive }) {
  const groupRef = useRef();
  const knotMatRef = useRef();
  const haloRef = useRef();
  const { pointer } = useThree();

  const copperColor = useMemo(() => new THREE.Color('#c45d28'), []);
  const tealColor = useMemo(() => new THREE.Color('#0e7490'), []);
  const emeraldColor = useMemo(() => new THREE.Color('#047857'), []);
  const targetColor = useMemo(() => new THREE.Color('#c45d28'), []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const p = scrollProgress.current;

    if (groupRef.current) {
      const targetX = p < 0.18 ? 1.9 : p < 0.45 ? -1.95 : p < 0.72 ? 1.95 : 0;
      const targetY = Math.cos(p * Math.PI * 2) * 0.25 + 0.15;
      const targetZ = p > 0.82 ? 0.5 : 0;

      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, delta * 2.2);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, delta * 2.2);
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, delta * 2.2);

      if (!interactive) {
        groupRef.current.rotation.y += delta * (0.28 + p * 0.35);
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          pointer.y * 0.3 + p * 0.7,
          delta * 2.5
        );
        groupRef.current.rotation.z = THREE.MathUtils.lerp(
          groupRef.current.rotation.z,
          -pointer.x * 0.25,
          delta * 2.5
        );
      }
    }

    if (haloRef.current) {
      haloRef.current.rotation.z = -t * 0.35;
      haloRef.current.rotation.x = Math.PI / 2.4 + Math.sin(t * 0.5) * 0.12;
    }

    if (knotMatRef.current) {
      if (p < 0.33) {
        targetColor.copy(copperColor).lerp(tealColor, p / 0.33);
      } else if (p < 0.66) {
        targetColor.copy(tealColor).lerp(emeraldColor, (p - 0.33) / 0.33);
      } else {
        targetColor.copy(emeraldColor).lerp(copperColor, (p - 0.66) / 0.34);
      }
      knotMatRef.current.color.lerp(targetColor, delta * 3);
    }
  });

  return (
    <group ref={groupRef} position={[1.9, 0.15, 0]}>
      <Float speed={1.6} rotationIntensity={0.35} floatIntensity={0.65}>
        {/* Sculpted Ceramic-Metallic Torus Knot */}
        <mesh castShadow>
          <torusKnotGeometry args={[0.92, 0.26, 180, 28, 2, 3]} />
          <meshPhysicalMaterial
            ref={knotMatRef}
            color="#c45d28"
            roughness={0.22}
            metalness={0.35}
            clearcoat={0.9}
            clearcoatRoughness={0.12}
          />
        </mesh>

        {/* Architectural Outer Halo */}
        <mesh ref={haloRef}>
          <torusGeometry args={[1.95, 0.015, 16, 120]} />
          <meshStandardMaterial color="#151311" transparent opacity={0.25} roughness={0.3} />
        </mesh>

        {/* Floating Geometric Prisms */}
        {[0, 1, 2, 3, 4].map((idx) => {
          const angle = (idx * Math.PI * 2) / 5;
          return (
            <mesh
              key={idx}
              position={[Math.cos(angle) * 1.95, Math.sin(angle * 2) * 0.45, Math.sin(angle) * 1.95]}
            >
              <octahedronGeometry args={[0.09, 0]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? '#c45d28' : '#0e7490'}
                roughness={0.25}
                metalness={0.5}
              />
            </mesh>
          );
        })}
      </Float>
    </group>
  );
}

export default function StoryCanvas({ scrollProgress, interactive }) {
  return (
    <div className={`canvas-backdrop ${interactive ? 'interactive' : ''}`} aria-hidden={!interactive}>
      <Canvas
        camera={{ position: [0, 0.4, 6.4], fov: 46 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={['#f7f4ee']} />
        <fog attach="fog" args={['#f7f4ee', 7, 17]} />

        <ambientLight intensity={0.95} />
        <directionalLight position={[5, 7, 5]} intensity={1.7} color="#fffaf0" />
        <pointLight position={[-4, 2, 4]} intensity={1.2} color="#c45d28" />
        <pointLight position={[4, -2, 3]} intensity={1.0} color="#0e7490" />

        <KineticWaveTerrain scrollProgress={scrollProgress} />
        <SculptedStudioPiece scrollProgress={scrollProgress} interactive={interactive} />

        <Sparkles count={75} scale={12} size={1.8} speed={0.25} opacity={0.35} color="#c45d28" />
        <Sparkles count={50} scale={14} size={1.4} speed={0.2} opacity={0.28} color="#0e7490" />

        {interactive && <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.65} />}
      </Canvas>
    </div>
  );
}
