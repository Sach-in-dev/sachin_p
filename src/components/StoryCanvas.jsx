import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Line, Sparkles, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function TechCircuitGrid({ scrollProgress }) {
  const gridRef = useRef();
  const pulseRef = useRef();

  const busLines = useMemo(() => {
    const lines = [];
    for (let i = -6; i <= 6; i += 2) {
      lines.push([
        [-7, 0, i],
        [7, 0, i],
      ]);
      lines.push([
        [i, 0, -7],
        [i, 0, 7],
      ]);
    }
    return lines;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const p = scrollProgress.current;
    if (gridRef.current) {
      gridRef.current.rotation.z = Math.sin(t * 0.15) * 0.04 + p * 0.25;
      gridRef.current.position.y = -2.25 + Math.sin(t * 0.4) * 0.08;
    }
    if (pulseRef.current) {
      pulseRef.current.position.x = Math.sin(t * 0.9) * 4.5;
      pulseRef.current.position.z = Math.cos(t * 0.7) * 4.5;
    }
  });

  return (
    <group ref={gridRef} position={[0, -2.25, -2.2]} rotation={[0.32, 0.35, 0]}>
      {busLines.map((pts, idx) => (
        <Line
          key={idx}
          points={pts}
          color={idx % 2 === 0 ? '#c45d28' : '#0e7490'}
          lineWidth={0.9}
          transparent
          opacity={0.18}
        />
      ))}

      {/* Traveling Data Packet Pulse */}
      <mesh ref={pulseRef} position={[0, 0.06, 0]}>
        <boxGeometry args={[0.16, 0.16, 0.16]} />
        <meshStandardMaterial color="#c45d28" emissive="#c45d28" emissiveIntensity={0.6} />
      </mesh>
    </group>
  );
}

function DistributedTechCluster({ scrollProgress, interactive }) {
  const groupRef = useRef();
  const coreMatRef = useRef();
  const { pointer, size } = useThree();
  const isMobile = size.width < 768;

  const copperColor = useMemo(() => new THREE.Color('#c45d28'), []);
  const tealColor = useMemo(() => new THREE.Color('#0e7490'), []);
  const emeraldColor = useMemo(() => new THREE.Color('#047857'), []);
  const targetColor = useMemo(() => new THREE.Color('#c45d28'), []);

  // Deterministic 3D network topology nodes & edges
  const { nodes, edges } = useMemo(() => {
    const pts = [];
    const count = 12;
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 1.75 + (i % 3) * 0.28;
      pts.push([
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi),
        r * Math.sin(phi) * Math.sin(theta),
      ]);
    }

    const linkPairs = [];
    for (let i = 0; i < count; i++) {
      linkPairs.push([[0, 0, 0], pts[i]]);
      linkPairs.push([pts[i], pts[(i + 1) % count]]);
      linkPairs.push([pts[i], pts[(i + 3) % count]]);
    }
    return { nodes: pts, edges: linkPairs };
  }, []);

  useFrame((state, delta) => {
    const p = scrollProgress.current;

    if (groupRef.current) {
      const targetX = isMobile ? 0 : p < 0.18 ? 2.35 : p < 0.45 ? -2.2 : p < 0.72 ? 2.25 : 0;
      const targetY = isMobile ? 0.55 : Math.sin(p * Math.PI * 2) * 0.22 + 0.12;
      const targetZ = isMobile ? -1.4 : p > 0.82 ? 0.35 : 0;
      const targetScale = isMobile ? 0.62 : 1;

      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, delta * 2.2);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, delta * 2.2);
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, delta * 2.2);
      groupRef.current.scale.setScalar(THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, delta * 2.5));

      if (!interactive) {
        groupRef.current.rotation.y += delta * (0.24 + p * 0.28);
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          pointer.y * 0.28 + p * 0.6,
          delta * 2.5
        );
        groupRef.current.rotation.z = THREE.MathUtils.lerp(
          groupRef.current.rotation.z,
          -pointer.x * 0.22,
          delta * 2.5
        );
      }
    }

    if (coreMatRef.current) {
      if (p < 0.33) {
        targetColor.copy(copperColor).lerp(tealColor, p / 0.33);
      } else if (p < 0.66) {
        targetColor.copy(tealColor).lerp(emeraldColor, (p - 0.33) / 0.33);
      } else {
        targetColor.copy(emeraldColor).lerp(copperColor, (p - 0.66) / 0.34);
      }
      coreMatRef.current.color.lerp(targetColor, delta * 3);
    }
  });

  return (
    <group ref={groupRef} position={[1.9, 0.1, 0]}>
      <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.5}>
        {/* Central Compute / Processor Core */}
        <mesh>
          <boxGeometry args={[0.92, 0.92, 0.92]} />
          <meshPhysicalMaterial
            ref={coreMatRef}
            color="#c45d28"
            roughness={0.2}
            metalness={0.4}
            clearcoat={0.9}
            clearcoatRoughness={0.12}
          />
        </mesh>

        {/* Outer Wireframe Server Chassis */}
        <mesh scale={1.38}>
          <boxGeometry args={[0.92, 0.92, 0.92]} />
          <meshStandardMaterial color="#151311" wireframe transparent opacity={0.28} />
        </mesh>

        {/* Network Topology Edges */}
        {edges.map((pair, idx) => (
          <Line
            key={idx}
            points={pair}
            color={idx % 2 === 0 ? '#0e7490' : '#c45d28'}
            lineWidth={1}
            transparent
            opacity={0.32}
          />
        ))}

        {/* Distributed Compute Nodes (Cubes & Octahedrons) */}
        {nodes.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            {idx % 2 === 0 ? <boxGeometry args={[0.16, 0.16, 0.16]} /> : <octahedronGeometry args={[0.12, 0]} />}
            <meshStandardMaterial
              color={idx % 3 === 0 ? '#c45d28' : idx % 3 === 1 ? '#0e7490' : '#047857'}
              roughness={0.25}
              metalness={0.5}
            />
          </mesh>
        ))}
      </Float>
    </group>
  );
}

export default function StoryCanvas({ scrollProgress, interactive }) {
  return (
    <div className={`canvas-backdrop ${interactive ? 'interactive' : ''}`} aria-hidden={!interactive}>
      <Canvas
        camera={{ position: [0, 0.4, 6.5], fov: 46 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={['#f7f4ee']} />
        <fog attach="fog" args={['#f7f4ee', 7, 17]} />

        <ambientLight intensity={1.35} />
        <directionalLight position={[4, 6, 7]} intensity={2.1} color="#fffaf2" />
        <pointLight position={[-3, 2, 5]} intensity={1.5} color="#e08d58" />
        <pointLight position={[4, -1, 4]} intensity={1.2} color="#38bdf8" />

        <TechCircuitGrid scrollProgress={scrollProgress} />
        <DistributedTechCluster scrollProgress={scrollProgress} interactive={interactive} />

        <Sparkles count={70} scale={12} size={1.6} speed={0.25} opacity={0.32} color="#0e7490" />
        <Sparkles count={45} scale={13} size={1.4} speed={0.2} opacity={0.28} color="#c45d28" />

        {interactive && <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.65} />}
      </Canvas>
    </div>
  );
}
