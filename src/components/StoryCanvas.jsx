import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, RoundedBox, Line, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Station 1 (z = 0): Stylized 3D Studio Laptop & Floating UI Layers.
 * As the user scrolls out of the Hero, the camera zooms INTO the glowing screen!
 */
function StationLaptop({ scrollProgress }) {
  const groupRef = useRef();
  const uiFloatRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (uiFloatRef.current) {
      uiFloatRef.current.position.y = 0.55 + Math.sin(t * 1.4) * 0.06;
    }
    if (groupRef.current) {
      groupRef.current.rotation.y = -0.38 + Math.sin(t * 0.45) * 0.05;
    }
  });

  return (
    <group ref={groupRef} position={[2.0, -0.35, 0.4]} rotation={[0.12, -0.38, 0]}>
      {/* Laptop Base */}
      <RoundedBox args={[2.3, 0.09, 1.55]} radius={0.03} smoothness={4} position={[0, 0, 0]}>
        <meshPhysicalMaterial color="#dcd5c9" roughness={0.25} metalness={0.45} clearcoat={0.6} />
      </RoundedBox>

      {/* Keyboard Deck */}
      <RoundedBox args={[1.95, 0.02, 0.95]} radius={0.01} position={[0, 0.05, -0.15]}>
        <meshStandardMaterial color="#2a2622" roughness={0.5} />
      </RoundedBox>

      {/* Trackpad */}
      <RoundedBox args={[0.72, 0.015, 0.42]} radius={0.01} position={[0, 0.05, 0.5]}>
        <meshStandardMaterial color="#c4bcb0" roughness={0.3} />
      </RoundedBox>

      {/* Laptop Lid / Screen Hinged Up */}
      <group position={[0, 0.06, -0.76]} rotation={[-0.24, 0, 0]}>
        <RoundedBox args={[2.3, 1.45, 0.06]} radius={0.03} smoothness={4} position={[0, 0.72, 0]}>
          <meshPhysicalMaterial color="#1d1a17" roughness={0.25} metalness={0.55} clearcoat={0.8} />
        </RoundedBox>

        {/* Glowing Display Panel */}
        <mesh position={[0, 0.72, 0.035]}>
          <planeGeometry args={[2.12, 1.28]} />
          <meshStandardMaterial color="#13161b" emissive="#0e7490" emissiveIntensity={0.45} roughness={0.2} />
        </mesh>

        {/* Code / UI Bars Inside Screen */}
        <group position={[-0.55, 0.95, 0.045]}>
          <mesh position={[0.2, 0, 0]}>
            <boxGeometry args={[0.85, 0.07, 0.01]} />
            <meshStandardMaterial color="#c45d28" emissive="#c45d28" emissiveIntensity={0.7} />
          </mesh>
          <mesh position={[0.35, -0.16, 0]}>
            <boxGeometry args={[1.15, 0.05, 0.01]} />
            <meshStandardMaterial color="#7dd3fc" emissive="#7dd3fc" emissiveIntensity={0.5} />
          </mesh>
          <mesh position={[0.15, -0.3, 0]}>
            <boxGeometry args={[0.75, 0.05, 0.01]} />
            <meshStandardMaterial color="#6ee7b7" emissive="#6ee7b7" emissiveIntensity={0.5} />
          </mesh>
          <mesh position={[0.42, -0.44, 0]}>
            <boxGeometry args={[1.3, 0.05, 0.01]} />
            <meshStandardMaterial color="#f4efe6" emissive="#f4efe6" emissiveIntensity={0.35} />
          </mesh>
        </group>
      </group>

      {/* Floating Holographic UI Cards Rising Out of the Laptop */}
      <group ref={uiFloatRef} position={[0.35, 0.55, 0.35]}>
        <RoundedBox args={[0.92, 0.58, 0.03]} radius={0.04} position={[0.6, 0.45, 0.2]} rotation={[0.05, -0.2, 0]}>
          <meshPhysicalMaterial color="#c45d28" transparent opacity={0.75} roughness={0.15} clearcoat={0.9} />
        </RoundedBox>
        <RoundedBox args={[0.72, 0.46, 0.03]} radius={0.04} position={[-0.65, 0.65, 0.1]} rotation={[-0.05, 0.25, 0]}>
          <meshPhysicalMaterial color="#0e7490" transparent opacity={0.7} roughness={0.15} clearcoat={0.9} />
        </RoundedBox>
      </group>
    </group>
  );
}

/**
 * Station 2 (z = -9): Architectural Career Milestone Rings & Nodes
 */
function StationTimeline() {
  const ringRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.22;
      ringRef.current.rotation.y = Math.sin(t * 0.3) * 0.25;
    }
  });

  return (
    <group position={[-1.9, 0.15, -9]}>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.4}>
        <group ref={ringRef}>
          <mesh>
            <torusGeometry args={[1.65, 0.03, 20, 100]} />
            <meshPhysicalMaterial color="#c45d28" roughness={0.2} metalness={0.4} clearcoat={0.8} />
          </mesh>
          <mesh rotation={[Math.PI / 3, 0, 0]}>
            <torusGeometry args={[1.3, 0.022, 20, 100]} />
            <meshPhysicalMaterial color="#0e7490" roughness={0.2} metalness={0.4} clearcoat={0.8} />
          </mesh>

          {/* Milestone Nodes */}
          {[0, 1, 2, 3].map((i) => {
            const a = (i * Math.PI) / 2;
            return (
              <mesh key={i} position={[Math.cos(a) * 1.65, Math.sin(a) * 1.65, 0]}>
                <octahedronGeometry args={[0.16, 0]} />
                <meshPhysicalMaterial
                  color={i % 2 === 0 ? '#c45d28' : '#0e7490'}
                  roughness={0.18}
                  clearcoat={0.9}
                />
              </mesh>
            );
          })}
        </group>

        {/* Central Timeline Prism */}
        <mesh>
          <dodecahedronGeometry args={[0.52, 0]} />
          <meshPhysicalMaterial color="#e8a87c" roughness={0.22} metalness={0.25} clearcoat={0.85} />
        </mesh>
      </Float>
    </group>
  );
}

/**
 * Station 3 (z = -18): Layered 3D Tech Stack Architecture
 */
function StationStackLayers() {
  const stackRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (stackRef.current) {
      stackRef.current.rotation.y = t * 0.28;
    }
  });

  const layers = [
    { y: 0.9, color: '#c45d28', size: 1.5 },
    { y: 0.3, color: '#0e7490', size: 1.75 },
    { y: -0.3, color: '#047857', size: 2.0 },
    { y: -0.9, color: '#151311', size: 2.25 },
  ];

  return (
    <group position={[2.05, 0, -18]}>
      <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.35}>
        <group ref={stackRef} rotation={[0.35, 0, -0.15]}>
          {layers.map((layer, idx) => (
            <RoundedBox
              key={idx}
              args={[layer.size, 0.1, layer.size]}
              radius={0.04}
              smoothness={4}
              position={[0, layer.y, 0]}
            >
              <meshPhysicalMaterial
                color={layer.color}
                transparent
                opacity={0.78}
                roughness={0.2}
                metalness={0.3}
                clearcoat={0.9}
              />
            </RoundedBox>
          ))}
        </group>
      </Float>
    </group>
  );
}

/**
 * Station 4 (z = -27): 3D Project Showcase Monoliths
 */
function StationProjectGallery() {
  const galleryRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (galleryRef.current) {
      galleryRef.current.rotation.y = Math.sin(t * 0.35) * 0.22;
    }
  });

  const cards = [
    { pos: [-1.1, 0.35, 0.4], rot: [0, 0.28, 0], color: '#c45d28' },
    { pos: [0, -0.1, 0], rot: [0, 0, 0], color: '#0e7490' },
    { pos: [1.1, 0.25, -0.3], rot: [0, -0.28, 0], color: '#047857' },
  ];

  return (
    <group ref={galleryRef} position={[-1.85, 0, -27]}>
      {cards.map((c, idx) => (
        <Float key={idx} speed={1.4 + idx * 0.2} rotationIntensity={0.15} floatIntensity={0.35}>
          <RoundedBox args={[0.92, 1.38, 0.08]} radius={0.05} smoothness={4} position={c.pos} rotation={c.rot}>
            <meshPhysicalMaterial
              color={c.color}
              transparent
              opacity={0.82}
              roughness={0.2}
              metalness={0.3}
              clearcoat={0.9}
            />
          </RoundedBox>
        </Float>
      ))}
    </group>
  );
}

/**
 * Station 5 (z = -36): Security Shield & Signal Beacon
 */
function StationBeacon() {
  const beaconRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (beaconRef.current) {
      beaconRef.current.rotation.y = t * 0.45;
      beaconRef.current.rotation.x = Math.sin(t * 0.5) * 0.2;
    }
  });

  return (
    <group position={[0, 0.1, -36]}>
      <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.45}>
        <mesh ref={beaconRef}>
          <icosahedronGeometry args={[1.05, 0]} />
          <meshPhysicalMaterial
            color="#c45d28"
            roughness={0.18}
            metalness={0.45}
            clearcoat={0.95}
          />
        </mesh>

        <mesh rotation={[Math.PI / 2.3, 0.3, 0]}>
          <torusGeometry args={[1.75, 0.02, 20, 120]} />
          <meshStandardMaterial color="#0e7490" transparent opacity={0.65} />
        </mesh>

        <mesh rotation={[Math.PI / 3, -0.4, 0]}>
          <torusGeometry args={[2.1, 0.015, 20, 120]} />
          <meshStandardMaterial color="#047857" transparent opacity={0.45} />
        </mesh>
      </Float>
    </group>
  );
}

/**
 * Cinema Camera Flythrough Rig:
 * Zooms from Hero Laptop (z=6.2) -> right into/past Laptop Screen -> Timeline (-9) ->
 * Tech Stack (-18) -> Project Gallery (-27) -> Final Beacon (-36).
 */
function CameraFlythroughRig({ scrollProgress }) {
  const { camera, pointer, size } = useThree();
  const isMobile = size.width < 768;

  const pathLine = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 80; i++) {
      const z = 4 - i * 0.55;
      const x = Math.sin(i * 0.18) * 1.4;
      pts.push([x, -1.6, z]);
    }
    return pts;
  }, []);

  useFrame((_, delta) => {
    const p = scrollProgress.current;

    // Fly through Z-corridor as user scrolls
    const targetZ = 6.2 - p * 36.5;

    // Gentle S-curve banking toward each station
    const baseSwayX = isMobile ? 0 : Math.sin(p * Math.PI * 3.2) * 0.85;
    const targetX = baseSwayX + pointer.x * 0.35;
    const targetY = 0.25 + Math.cos(p * Math.PI * 2) * 0.2 + pointer.y * 0.22;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, delta * 3.0);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, delta * 3.0);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, delta * 3.2);

    // Subtle look-ahead target down the corridor
    const lookX = isMobile ? 0 : Math.sin(p * Math.PI * 3.2) * 0.35;
    camera.lookAt(lookX, 0.05, camera.position.z - 6.5);
  });

  return (
    <Line
      points={pathLine}
      color="#c45d28"
      lineWidth={1}
      transparent
      opacity={0.18}
    />
  );
}

export default function StoryCanvas({ scrollProgress }) {
  return (
    <div className="canvas-backdrop" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0.25, 6.2], fov: 46 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={['#f7f4ee']} />
        <fog attach="fog" args={['#f7f4ee', 6.5, 16.5]} />

        <ambientLight intensity={1.35} />
        <directionalLight position={[5, 7, 7]} intensity={2.0} color="#fffaf2" />
        <pointLight position={[-4, 2, 4]} intensity={1.3} color="#c45d28" />
        <pointLight position={[4, -2, -10]} intensity={1.2} color="#0e7490" />
        <pointLight position={[-4, 2, -25]} intensity={1.2} color="#047857" />

        <CameraFlythroughRig scrollProgress={scrollProgress} />

        <StationLaptop scrollProgress={scrollProgress} />
        <StationTimeline />
        <StationStackLayers />
        <StationProjectGallery />
        <StationBeacon />

        <Sparkles count={140} scale={[10, 8, 46]} position={[0, 0, -16]} size={1.6} speed={0.2} opacity={0.28} color="#c45d28" />
        <Sparkles count={90} scale={[10, 8, 46]} position={[0, 0, -16]} size={1.4} speed={0.18} opacity={0.24} color="#0e7490" />
      </Canvas>
    </div>
  );
}
