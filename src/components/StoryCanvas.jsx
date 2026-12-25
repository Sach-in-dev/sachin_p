import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, MeshDistortMaterial, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

function FluidSculpture({ scrollProgress }) {
  const groupRef = useRef();
  const matRef = useRef();
  const { pointer, size } = useThree();
  const isMobile = size.width < 768;

  const warmApricot = useMemo(() => new THREE.Color('#e8a87c'), []);
  const softTeal = useMemo(() => new THREE.Color('#84b9c8'), []);
  const sageMint = useMemo(() => new THREE.Color('#8cc5b0'), []);
  const targetColor = useMemo(() => new THREE.Color('#e8a87c'), []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const p = scrollProgress.current;

    if (groupRef.current) {
      const targetX = isMobile ? 0 : p < 0.2 ? 2.25 : p < 0.5 ? -2.2 : p < 0.78 ? 2.2 : 0;
      const targetY = isMobile ? 0.35 : Math.sin(p * Math.PI * 2) * 0.28;
      const targetZ = isMobile ? -1.4 : -0.2;
      const targetScale = isMobile ? 0.65 : 1;

      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, delta * 2.0);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, delta * 2.0);
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, delta * 2.0);
      groupRef.current.scale.setScalar(THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, delta * 2.2));

      groupRef.current.rotation.y += delta * 0.18;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        pointer.y * 0.18,
        delta * 2
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        -pointer.x * 0.15,
        delta * 2
      );
    }

    if (matRef.current) {
      if (p < 0.33) {
        targetColor.copy(warmApricot).lerp(softTeal, p / 0.33);
      } else if (p < 0.66) {
        targetColor.copy(softTeal).lerp(sageMint, (p - 0.33) / 0.33);
      } else {
        targetColor.copy(sageMint).lerp(warmApricot, (p - 0.66) / 0.34);
      }
      matRef.current.color.lerp(targetColor, delta * 2.5);
      matRef.current.distort = 0.34 + Math.sin(t * 0.6) * 0.08;
    }
  });

  return (
    <group ref={groupRef} position={[2.25, 0, -0.2]}>
      <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.45}>
        {/* Smooth Tactile Liquid-Ceramic Core */}
        <mesh>
          <sphereGeometry args={[1.25, 64, 64]} />
          <MeshDistortMaterial
            ref={matRef}
            color="#e8a87c"
            roughness={0.22}
            metalness={0.12}
            distort={0.35}
            speed={1.6}
          />
        </mesh>

        {/* Minimalist Architectural Halo */}
        <mesh rotation={[Math.PI / 2.4, 0.25, 0]}>
          <torusGeometry args={[1.75, 0.012, 24, 120]} />
          <meshStandardMaterial color="#c45d28" transparent opacity={0.35} roughness={0.3} />
        </mesh>
      </Float>
    </group>
  );
}

function SpatialGlassFrames({ scrollProgress }) {
  const layersRef = useRef();
  const { pointer, size } = useThree();
  const isMobile = size.width < 768;

  useFrame((_, delta) => {
    if (!layersRef.current) return;
    const p = scrollProgress.current;
    layersRef.current.rotation.y = THREE.MathUtils.lerp(
      layersRef.current.rotation.y,
      pointer.x * 0.14 + Math.sin(p * Math.PI) * 0.2,
      delta * 2
    );
    layersRef.current.rotation.x = THREE.MathUtils.lerp(
      layersRef.current.rotation.x,
      -pointer.y * 0.1,
      delta * 2
    );
  });

  if (isMobile) return null;

  return (
    <group ref={layersRef} position={[2.15, 0, 0.35]}>
      {/* Floating UI Artboard Pane 1 */}
      <Float speed={1.8} rotationIntensity={0.12} floatIntensity={0.35}>
        <RoundedBox args={[1.55, 1.0, 0.03]} radius={0.08} smoothness={4} position={[-0.75, 0.95, 0.6]} rotation={[0.08, -0.22, 0.05]}>
          <meshPhysicalMaterial
            color="#ffffff"
            transparent
            opacity={0.42}
            roughness={0.12}
            transmission={0.55}
            thickness={0.4}
          />
        </RoundedBox>
      </Float>

      {/* Floating UI Artboard Pane 2 */}
      <Float speed={1.5} rotationIntensity={0.12} floatIntensity={0.3}>
        <RoundedBox args={[1.25, 0.85, 0.03]} radius={0.08} smoothness={4} position={[0.95, -0.9, 0.8]} rotation={[-0.06, -0.18, -0.04]}>
          <meshPhysicalMaterial
            color="#ffffff"
            transparent
            opacity={0.38}
            roughness={0.12}
            transmission={0.55}
            thickness={0.4}
          />
        </RoundedBox>
      </Float>
    </group>
  );
}

export default function StoryCanvas({ scrollProgress }) {
  return (
    <div className="canvas-backdrop" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 6.5], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={['#f7f4ee']} />
        <fog attach="fog" args={['#f7f4ee', 7.5, 16]} />

        <ambientLight intensity={1.4} />
        <directionalLight position={[5, 6, 7]} intensity={1.8} color="#fffaf2" />
        <pointLight position={[-4, 2, 5]} intensity={1.2} color="#e8a87c" />
        <pointLight position={[4, -3, 4]} intensity={1.1} color="#84b9c8" />

        <FluidSculpture scrollProgress={scrollProgress} />
        <SpatialGlassFrames scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
}
