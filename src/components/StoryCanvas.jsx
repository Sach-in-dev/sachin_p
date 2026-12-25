import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, RoundedBox, Line, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Generates crisp high-DPI CanvasTexture for MacBook Pro screen & 3D Journey plaques.
 */
function createScreenTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');

  // macOS dark developer backdrop
  const grad = ctx.createLinearGradient(0, 0, 1024, 640);
  grad.addColorStop(0, '#121316');
  grad.addColorStop(1, '#1c1816');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 640);

  // Top macOS menu bar
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.fillRect(0, 0, 1024, 38);
  ctx.fillStyle = '#e5e0d8';
  ctx.font = '600 16px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('sachin-yadav.dev', 28, 25);
  ctx.fillStyle = '#e08d58';
  ctx.font = '500 14px "JetBrains Mono", monospace';
  ctx.fillText('● LIVE  |  MUMBAI  |  FULL-STACK & AI', 680, 24);

  // Window traffic lights
  const dots = ['#ff5f56', '#ffbd2e', '#27c93f'];
  dots.forEach((c, i) => {
    ctx.beginPath();
    ctx.arc(44 + i * 24, 82, 8, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  });

  // Terminal / Code Editor Panel
  ctx.strokeStyle = 'rgba(224,141,88,0.3)';
  ctx.lineWidth = 2;
  ctx.strokeRect(28, 60, 968, 540);

  const lines = [
    { text: '$ whoami', color: '#7dd3fc', y: 140 },
    { text: '> Sachin Yadav — Full Stack & AI Systems Architect', color: '#f4efe6', y: 185 },
    { text: '$ cat ./journey.json', color: '#7dd3fc', y: 245 },
    { text: '  "2022–2025": "BCA @ Tilak Maharashtra Vidyapeeth (8.7 CGPA)",', color: '#e08d58', y: 295 },
    { text: '  "2023–Now" : "Full Stack Developer @ Binary Stitch",', color: '#6ee7b7', y: 340 },
    { text: '  "2026–Now" : "MCA + AI Automation & VAPT Security",', color: '#e08d58', y: 385 },
    { text: '  "shipped"  : ["HDFC Life AI", "SprintCart", "NyaayVaad", "26 Retails"]', color: '#7dd3fc', y: 430 },
    { text: '$ scroll --to-explore-journey _', color: '#6ee7b7', y: 505 },
  ];

  ctx.font = '500 22px "JetBrains Mono", monospace';
  lines.forEach((l) => {
    ctx.fillStyle = l.color;
    ctx.fillText(l.text, 56, l.y);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createPlaqueTexture(eyebrow, title, subtitle, accentColor) {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 420;
  const ctx = canvas.getContext('2d');

  // Frosted ivory card
  ctx.fillStyle = 'rgba(255, 253, 249, 0.94)';
  ctx.fillRect(0, 0, 768, 420);

  // Subtle accent border
  ctx.strokeStyle = accentColor;
  ctx.lineWidth = 6;
  ctx.strokeRect(10, 10, 748, 400);

  // Eyebrow badge
  ctx.fillStyle = accentColor;
  ctx.font = '700 22px "JetBrains Mono", monospace';
  ctx.fillText(eyebrow.toUpperCase(), 48, 86);

  // Main title
  ctx.fillStyle = '#151311';
  ctx.font = '700 44px "Syne", sans-serif';
  ctx.fillText(title, 48, 165);

  // Subtitle lines
  ctx.fillStyle = '#585149';
  ctx.font = '400 25px "Plus Jakarta Sans", sans-serif';
  const words = subtitle.split(' ');
  let line = '';
  let y = 235;
  words.forEach((w) => {
    const test = line + w + ' ';
    if (ctx.measureText(test).width > 660) {
      ctx.fillText(line, 48, y);
      line = w + ' ';
      y += 38;
    } else {
      line = test;
    }
  });
  ctx.fillText(line, 48, y);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Station 1 (z = 0.6): Sleek 3D MacBook Pro (Space Black Aluminum)
 */
function MacBookPro3D() {
  const laptopRef = useRef();
  const screenTex = useMemo(() => createScreenTexture(), []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (laptopRef.current) {
      laptopRef.current.rotation.y = -0.34 + Math.sin(t * 0.45) * 0.04;
      laptopRef.current.position.y = -0.45 + Math.sin(t * 0.9) * 0.05;
    }
  });

  // Individual keycaps grid for authentic MacBook Pro keyboard look
  const keyRows = useMemo(() => {
    const rows = [];
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 13; c++) {
        rows.push({
          x: -0.92 + c * 0.153,
          z: -0.42 + r * 0.145,
        });
      }
    }
    return rows;
  }, []);

  return (
    <group ref={laptopRef} position={[2.05, -0.45, 0.6]} rotation={[0.1, -0.34, 0]}>
      {/* MacBook Pro Unibody Base (Space Black / Dark Anodized Aluminum) */}
      <RoundedBox args={[2.65, 0.095, 1.82]} radius={0.035} smoothness={5} position={[0, 0, 0]}>
        <meshPhysicalMaterial color="#2b2b2f" roughness={0.28} metalness={0.78} clearcoat={0.5} />
      </RoundedBox>

      {/* Recessed Keyboard Well */}
      <RoundedBox args={[2.16, 0.015, 0.84]} radius={0.015} position={[0, 0.048, -0.18]}>
        <meshStandardMaterial color="#18181b" roughness={0.6} />
      </RoundedBox>

      {/* Individual Scissor-Switch Keycaps */}
      {keyRows.map((k, idx) => (
        <mesh key={idx} position={[k.x, 0.06, k.z]}>
          <boxGeometry args={[0.125, 0.015, 0.115]} />
          <meshStandardMaterial color="#111113" roughness={0.4} metalness={0.2} />
        </mesh>
      ))}

      {/* Large Glass Force-Touch Trackpad */}
      <RoundedBox args={[0.92, 0.01, 0.56]} radius={0.018} position={[0, 0.05, 0.55]}>
        <meshPhysicalMaterial color="#34343a" roughness={0.18} metalness={0.6} clearcoat={0.8} />
      </RoundedBox>

      {/* Speaker Grilles Left & Right */}
      <mesh position={[-1.18, 0.05, -0.18]}>
        <boxGeometry args={[0.12, 0.008, 0.82]} />
        <meshStandardMaterial color="#1c1c20" roughness={0.8} />
      </mesh>
      <mesh position={[1.18, 0.05, -0.18]}>
        <boxGeometry args={[0.12, 0.008, 0.82]} />
        <meshStandardMaterial color="#1c1c20" roughness={0.8} />
      </mesh>

      {/* Hinged MacBook Pro Display Lid */}
      <group position={[0, 0.05, -0.89]} rotation={[-0.2, 0, 0]}>
        {/* Aluminum Lid Shell */}
        <RoundedBox args={[2.65, 1.72, 0.055]} radius={0.035} smoothness={5} position={[0, 0.86, 0]}>
          <meshPhysicalMaterial color="#27272b" roughness={0.25} metalness={0.82} clearcoat={0.6} />
        </RoundedBox>

        {/* Glossy Black Display Bezel */}
        <mesh position={[0, 0.86, 0.029]}>
          <planeGeometry args={[2.54, 1.62]} />
          <meshStandardMaterial color="#09090b" roughness={0.12} metalness={0.3} />
        </mesh>

        {/* Liquid Retina XDR Screen Texture */}
        <mesh position={[0, 0.85, 0.033]}>
          <planeGeometry args={[2.44, 1.52]} />
          <meshBasicMaterial map={screenTex} />
        </mesh>

        {/* Iconic MacBook Pro Camera Notch */}
        <mesh position={[0, 1.58, 0.036]}>
          <boxGeometry args={[0.32, 0.065, 0.005]} />
          <meshStandardMaterial color="#09090b" />
        </mesh>
      </group>
    </group>
  );
}

/**
 * 3D Milestone Plaque Node along the Journey Corridor
 */
function JourneyMilestone3D({ position, eyebrow, title, subtitle, accent, shape = 'octa' }) {
  const tex = useMemo(() => createPlaqueTexture(eyebrow, title, subtitle, accent), [eyebrow, title, subtitle, accent]);
  const meshRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.45;
      meshRef.current.rotation.x = Math.sin(t * 0.6) * 0.18;
    }
  });

  return (
    <group position={position}>
      <Float speed={1.5} rotationIntensity={0.12} floatIntensity={0.35}>
        {/* Floating 3D Milestone Card */}
        <RoundedBox args={[2.65, 1.45, 0.06]} radius={0.05} smoothness={4}>
          <meshPhysicalMaterial color="#ffffff" roughness={0.2} clearcoat={0.7} />
        </RoundedBox>
        <mesh position={[0, 0, 0.035]}>
          <planeGeometry args={[2.58, 1.38]} />
          <meshBasicMaterial map={tex} />
        </mesh>

        {/* Companion 3D Geometric Emblem */}
        <mesh ref={meshRef} position={[1.75, 0.35, 0.25]}>
          {shape === 'octa' && <octahedronGeometry args={[0.28, 0]} />}
          {shape === 'dodeca' && <dodecahedronGeometry args={[0.28, 0]} />}
          {shape === 'icosa' && <icosahedronGeometry args={[0.28, 0]} />}
          <meshPhysicalMaterial color={accent} roughness={0.2} metalness={0.35} clearcoat={0.9} />
        </mesh>
      </Float>
    </group>
  );
}

/**
 * Cinema Camera Flythrough Rig:
 * Starts framing the 3D MacBook Pro (z = 6.2), zooms straight into its screen,
 * then flies along your chronological Journey milestones.
 */
function CameraFlythroughRig({ scrollProgress }) {
  const { camera, pointer, size } = useThree();
  const isMobile = size.width < 768;

  // Curved 3D Journey Rail
  const journeyRail = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 90; i++) {
      const z = 2 - i * 0.44;
      const x = Math.sin(i * 0.15) * 1.1;
      pts.push([x, -1.35, z]);
    }
    return pts;
  }, []);

  useFrame((_, delta) => {
    const p = scrollProgress.current;
    const targetZ = 6.3 - p * 38.0;
    const swayX = isMobile ? 0 : Math.sin(p * Math.PI * 3.0) * 0.75;
    const targetX = swayX + pointer.x * 0.3;
    const targetY = 0.22 + Math.cos(p * Math.PI * 2) * 0.18 + pointer.y * 0.18;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, delta * 3.0);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, delta * 3.0);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, delta * 3.2);

    const lookX = isMobile ? 0 : Math.sin(p * Math.PI * 3.0) * 0.35;
    camera.lookAt(lookX, 0.05, camera.position.z - 6.0);
  });

  return <Line points={journeyRail} color="#c45d28" lineWidth={1.1} transparent opacity={0.22} />;
}

export default function StoryCanvas({ scrollProgress }) {
  return (
    <div className="canvas-backdrop" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0.22, 6.3], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={['#f7f4ee']} />
        <fog attach="fog" args={['#f7f4ee', 6.5, 16.5]} />

        <ambientLight intensity={1.4} />
        <directionalLight position={[5, 7, 7]} intensity={2.1} color="#fffaf2" />
        <pointLight position={[-4, 3, 5]} intensity={1.4} color="#c45d28" />
        <pointLight position={[4, 2, -12]} intensity={1.2} color="#0e7490" />
        <pointLight position={[-4, 2, -26]} intensity={1.2} color="#047857" />

        <CameraFlythroughRig scrollProgress={scrollProgress} />

        {/* 1. Hero MacBook Pro */}
        <MacBookPro3D />

        {/* 2. Journey Milestones Along the 3D Corridor */}
        <JourneyMilestone3D
          position={[-1.95, 0.15, -8.5]}
          eyebrow="2022 – 2025 • Foundation"
          title="BCA • 8.7 CGPA"
          subtitle="Tilak Maharashtra Vidyapeeth, Pune — algorithms, databases & web engineering."
          accent="#c45d28"
          shape="octa"
        />

        <JourneyMilestone3D
          position={[1.95, 0.2, -17.0]}
          eyebrow="2023 – Present • Experience"
          title="Binary Stitch"
          subtitle="Full Stack & AI Developer shipping React, FastAPI, Django & CodeIgniter 4 platforms."
          accent="#0e7490"
          shape="dodeca"
        />

        <JourneyMilestone3D
          position={[-1.85, 0.15, -25.5]}
          eyebrow="Production Impact"
          title="AI & Automation"
          subtitle="HDFC Life IRDAI CAPTCHA automation, SprintCart + Pari AI, NyaayVaad & 26 Retails."
          accent="#047857"
          shape="icosa"
        />

        <JourneyMilestone3D
          position={[0.2, 0.15, -34.0]}
          eyebrow="2026 – Present • Next Chapter"
          title="MCA & VAPT"
          subtitle="Pursuing MCA while delivering enterprise security audits & scalable AI systems."
          accent="#c45d28"
          shape="octa"
        />

        <Sparkles count={130} scale={[10, 8, 44]} position={[0, 0, -15]} size={1.6} speed={0.2} opacity={0.28} color="#c45d28" />
        <Sparkles count={85} scale={[10, 8, 44]} position={[0, 0, -15]} size={1.4} speed={0.18} opacity={0.22} color="#0e7490" />
      </Canvas>
    </div>
  );
}
