import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Line } from '@react-three/drei';
import * as THREE from 'three';

function createGlyphTexture(text, color) {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 128, 128);
  ctx.font = '700 64px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.fillText(text, 64, 64);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function BinaryStreamField({ scrollProgress }) {
  const groupRef = useRef();
  const { pointer } = useThree();

  const textures = useMemo(() => {
    return [
      createGlyphTexture('0', '#c45d28'),
      createGlyphTexture('1', '#0e7490'),
      createGlyphTexture('01', '#151311'),
      createGlyphTexture('10', '#047857'),
      createGlyphTexture('</>', '#c45d28'),
    ];
  }, []);

  const particles = useMemo(() => {
    const items = [];
    for (let i = 0; i < 68; i++) {
      // Deterministic pseudo-random spread
      const seed1 = Math.sin(i * 12.9898) * 43758.5453;
      const seed2 = Math.sin(i * 78.233) * 43758.5453;
      const seed3 = Math.sin(i * 39.425) * 43758.5453;
      const rx = seed1 - Math.floor(seed1);
      const ry = seed2 - Math.floor(seed2);
      const rz = seed3 - Math.floor(seed3);

      items.push({
        x: (rx - 0.5) * 14,
        y: (ry - 0.5) * 9,
        z: (rz - 0.5) * 7 - 1.5,
        speed: 0.35 + (i % 5) * 0.14,
        scale: 0.32 + (i % 4) * 0.08,
        texIdx: i % textures.length,
        opacity: 0.25 + (i % 3) * 0.14,
      });
    }
    return items;
  }, [textures]);

  const spriteRefs = useRef([]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const p = scrollProgress.current;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.12 + p * 0.4,
        delta * 2
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.y * 0.08,
        delta * 2
      );
    }

    spriteRefs.current.forEach((sprite, idx) => {
      if (!sprite) return;
      const item = particles[idx];
      sprite.position.y -= delta * item.speed;
      sprite.position.x += Math.sin(t * 0.8 + idx) * delta * 0.08;
      if (sprite.position.y < -4.8) {
        sprite.position.y = 4.8;
      }
    });
  });

  return (
    <group ref={groupRef}>
      {particles.map((item, idx) => (
        <sprite
          key={idx}
          ref={(el) => (spriteRefs.current[idx] = el)}
          position={[item.x, item.y, item.z]}
          scale={[item.scale, item.scale, 1]}
        >
          <spriteMaterial
            map={textures[item.texIdx]}
            transparent
            opacity={item.opacity}
            depthWrite={false}
          />
        </sprite>
      ))}
    </group>
  );
}

function CreativeOrbitalCore({ scrollProgress }) {
  const groupRef = useRef();
  const ringARef = useRef();
  const ringBRef = useRef();
  const { pointer, size } = useThree();
  const isMobile = size.width < 768;

  const orbitRing = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      pts.push([Math.cos(a) * 1.65, Math.sin(a * 2) * 0.25, Math.sin(a) * 1.65]);
    }
    return pts;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const p = scrollProgress.current;

    if (groupRef.current) {
      const targetX = isMobile ? 0 : p < 0.18 ? 2.3 : p < 0.45 ? -2.25 : p < 0.72 ? 2.25 : 0;
      const targetY = isMobile ? 0.35 : Math.sin(p * Math.PI * 2) * 0.22;
      const targetZ = isMobile ? -1.6 : p > 0.82 ? 0.2 : 0;
      const targetScale = isMobile ? 0.62 : 1;

      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, delta * 2.2);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, delta * 2.2);
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, delta * 2.2);
      groupRef.current.scale.setScalar(THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, delta * 2.5));

      groupRef.current.rotation.y += delta * 0.3;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        pointer.y * 0.22 + 0.18,
        delta * 2.5
      );
    }

    if (ringARef.current) ringARef.current.rotation.z = t * 0.45;
    if (ringBRef.current) ringBRef.current.rotation.x = -t * 0.35;
  });

  return (
    <group ref={groupRef} position={[2.3, 0, 0]}>
      <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.45}>
        <mesh>
          <icosahedronGeometry args={[0.85, 1]} />
          <meshPhysicalMaterial
            color="#c45d28"
            roughness={0.2}
            metalness={0.35}
            clearcoat={0.9}
            wireframe
          />
        </mesh>

        <mesh scale={0.62}>
          <octahedronGeometry args={[0.85, 0]} />
          <meshPhysicalMaterial color="#0e7490" roughness={0.18} metalness={0.45} clearcoat={0.9} />
        </mesh>

        <Line points={orbitRing} color="#c45d28" lineWidth={1.3} transparent opacity={0.45} />

        <mesh ref={ringARef} rotation={[Math.PI / 2.6, 0, 0]}>
          <torusGeometry args={[1.38, 0.015, 16, 100]} />
          <meshStandardMaterial color="#0e7490" transparent opacity={0.45} />
        </mesh>

        <mesh ref={ringBRef} rotation={[Math.PI / 3, Math.PI / 4, 0]}>
          <torusGeometry args={[1.82, 0.012, 16, 100]} />
          <meshStandardMaterial color="#047857" transparent opacity={0.35} />
        </mesh>
      </Float>
    </group>
  );
}

export default function StoryCanvas({ scrollProgress }) {
  return (
    <div className="canvas-backdrop" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0.1, 6.6], fov: 46 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={['#f7f4ee']} />
        <fog attach="fog" args={['#f7f4ee', 6.5, 15]} />

        <ambientLight intensity={1.35} />
        <directionalLight position={[4, 6, 7]} intensity={2.0} color="#fffaf2" />
        <pointLight position={[-3, 2, 5]} intensity={1.4} color="#c45d28" />
        <pointLight position={[4, -2, 4]} intensity={1.2} color="#0e7490" />

        <BinaryStreamField scrollProgress={scrollProgress} />
        <CreativeOrbitalCore scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
}
