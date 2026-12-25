import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, RoundedBox, Line, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function createScreenTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 1024, 640);
  grad.addColorStop(0, '#111216');
  grad.addColorStop(1, '#1c1816');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 640);

  // macOS top bar
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.fillRect(0, 0, 1024, 38);
  ctx.fillStyle = '#e5e0d8';
  ctx.font = '600 16px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('sachin-yadav.dev — journey.tsx', 28, 25);
  ctx.fillStyle = '#e08d58';
  ctx.font = '500 14px "JetBrains Mono", monospace';
  ctx.fillText('● MUMBAI  |  FULL-STACK & AI', 710, 24);

  // Window traffic lights
  ['#ff5f56', '#ffbd2e', '#27c93f'].forEach((c, i) => {
    ctx.beginPath();
    ctx.arc(46 + i * 24, 82, 8, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  });

  ctx.strokeStyle = 'rgba(224,141,88,0.35)';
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
    { text: '$ entering workspace... _', color: '#6ee7b7', y: 505 },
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

  ctx.fillStyle = 'rgba(255, 253, 249, 0.95)';
  ctx.fillRect(0, 0, 768, 420);

  ctx.strokeStyle = accentColor;
  ctx.lineWidth = 6;
  ctx.strokeRect(10, 10, 748, 400);

  ctx.fillStyle = accentColor;
  ctx.font = '700 22px "JetBrains Mono", monospace';
  ctx.fillText(eyebrow.toUpperCase(), 48, 86);

  ctx.fillStyle = '#151311';
  ctx.font = '700 44px "Syne", sans-serif';
  ctx.fillText(title, 48, 165);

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
 * Space Grey MacBook Pro:
 * - Starts closed at scroll = 0
 * - Hinges open smoothly on initial scroll (0 -> 0.14)
 * - Camera zooms straight inside the screen (0.14 -> 0.28) where the entire journey unfolds
 */
function SpaceGreyMacBookPro({ scrollProgress }) {
  const laptopRef = useRef();
  const lidRef = useRef();
  const screenTex = useMemo(() => createScreenTexture(), []);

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

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const p = scrollProgress.current;

    if (laptopRef.current) {
      // Gently face the camera straight on as we prepare to zoom into the screen
      const alignProgress = THREE.MathUtils.clamp((p - 0.08) / 0.14, 0, 1);
      const targetRotY = THREE.MathUtils.lerp(-0.38, 0, alignProgress);
      const targetRotX = THREE.MathUtils.lerp(0.24, 0.06, alignProgress);

      laptopRef.current.rotation.y = THREE.MathUtils.lerp(
        laptopRef.current.rotation.y,
        targetRotY + Math.sin(t * 0.4) * 0.025,
        delta * 3.5
      );
      laptopRef.current.rotation.x = THREE.MathUtils.lerp(laptopRef.current.rotation.x, targetRotX, delta * 3.5);
      laptopRef.current.position.y = -0.45 + Math.sin(t * 0.85) * 0.04;
    }

    if (lidRef.current) {
      // Lid starts CLOSED (Math.PI / 2) and opens smoothly as user scrolls (0 -> 0.13)
      const openProgress = THREE.MathUtils.clamp(p / 0.13, 0, 1);
      const easedOpen = 1 - Math.pow(1 - openProgress, 3);
      const targetLidAngle = THREE.MathUtils.lerp(Math.PI / 2, -0.2, easedOpen);
      lidRef.current.rotation.x = THREE.MathUtils.lerp(lidRef.current.rotation.x, targetLidAngle, delta * 5.0);
    }
  });

  return (
    <group ref={laptopRef} position={[2.0, -0.45, 0.6]} rotation={[0.24, -0.38, 0]}>
      {/* Space Grey Anodized Aluminum Unibody Base */}
      <RoundedBox args={[2.65, 0.095, 1.82]} radius={0.035} smoothness={5} position={[0, 0, 0]}>
        <meshPhysicalMaterial color="#8c929c" roughness={0.28} metalness={0.82} clearcoat={0.45} />
      </RoundedBox>

      {/* Recessed Keyboard Well */}
      <RoundedBox args={[2.16, 0.015, 0.84]} radius={0.015} position={[0, 0.048, -0.18]}>
        <meshStandardMaterial color="#3b3f46" roughness={0.55} />
      </RoundedBox>

      {/* Scissor-Switch Keycaps */}
      {keyRows.map((k, idx) => (
        <mesh key={idx} position={[k.x, 0.06, k.z]}>
          <boxGeometry args={[0.125, 0.015, 0.115]} />
          <meshStandardMaterial color="#1f2227" roughness={0.42} metalness={0.2} />
        </mesh>
      ))}

      {/* Glass Force-Touch Trackpad (Space Grey Tint) */}
      <RoundedBox args={[0.92, 0.01, 0.56]} radius={0.018} position={[0, 0.05, 0.55]}>
        <meshPhysicalMaterial color="#7a808a" roughness={0.18} metalness={0.65} clearcoat={0.85} />
      </RoundedBox>

      {/* Left & Right Speaker Grilles */}
      <mesh position={[-1.18, 0.05, -0.18]}>
        <boxGeometry args={[0.12, 0.008, 0.82]} />
        <meshStandardMaterial color="#5c616a" roughness={0.8} />
      </mesh>
      <mesh position={[1.18, 0.05, -0.18]}>
        <boxGeometry args={[0.12, 0.008, 0.82]} />
        <meshStandardMaterial color="#5c616a" roughness={0.8} />
      </mesh>

      {/* Hinged Space Grey Display Lid (Starts Closed -> Opens on Scroll) */}
      <group ref={lidRef} position={[0, 0.055, -0.89]} rotation={[Math.PI / 2, 0, 0]}>
        {/* Outer Space Grey Lid Shell */}
        <RoundedBox args={[2.65, 1.72, 0.055]} radius={0.035} smoothness={5} position={[0, 0.86, 0]}>
          <meshPhysicalMaterial color="#8f959f" roughness={0.26} metalness={0.85} clearcoat={0.55} />
        </RoundedBox>

        {/* Minimal Metallic Emblem on Outer Closed Lid */}
        <mesh position={[0, 0.86, -0.03]}>
          <octahedronGeometry args={[0.16, 0]} />
          <meshPhysicalMaterial color="#d4d8df" roughness={0.12} metalness={0.95} clearcoat={1} />
        </mesh>

        {/* Glossy Black Display Bezel */}
        <mesh position={[0, 0.86, 0.029]}>
          <planeGeometry args={[2.54, 1.62]} />
          <meshStandardMaterial color="#09090b" roughness={0.12} metalness={0.3} />
        </mesh>

        {/* Liquid Retina XDR Screen */}
        <mesh position={[0, 0.85, 0.033]}>
          <planeGeometry args={[2.44, 1.52]} />
          <meshBasicMaterial map={screenTex} />
        </mesh>

        {/* MacBook Pro Camera Notch */}
        <mesh position={[0, 1.58, 0.036]}>
          <boxGeometry args={[0.32, 0.065, 0.005]} />
          <meshStandardMaterial color="#09090b" />
        </mesh>
      </group>
    </group>
  );
}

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
        <RoundedBox args={[2.65, 1.45, 0.06]} radius={0.05} smoothness={4}>
          <meshPhysicalMaterial color="#ffffff" roughness={0.2} clearcoat={0.7} />
        </RoundedBox>
        <mesh position={[0, 0, 0.035]}>
          <planeGeometry args={[2.58, 1.38]} />
          <meshBasicMaterial map={tex} />
        </mesh>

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
 * Cinema Camera Rig:
 * 1) Frames Space Grey MacBook Pro while lid opens (0 -> 0.14)
 * 2) Zooms directly into the MacBook Pro screen (0.14 -> 0.26)
 * 3) Travels through your Career Journey milestones underneath/inside (-8.5 -> -34.0)
 */
function CameraFlythroughRig({ scrollProgress }) {
  const { camera, pointer, size } = useThree();
  const isMobile = size.width < 768;

  const journeyRail = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 90; i++) {
      const z = -1.5 - i * 0.42;
      const x = Math.sin(i * 0.15) * 1.1;
      pts.push([x, -1.35, z]);
    }
    return pts;
  }, []);

  useFrame((_, delta) => {
    const p = scrollProgress.current;

    let targetX = 0;
    let targetY = 0.25;
    let targetZ = 6.3;
    let lookX = 0;
    let lookY = 0.05;
    let lookZ = 0;

    if (p < 0.24) {
      // Phase 1: Hover at Hero -> zoom into open MacBook Pro screen
      const zoomP = THREE.MathUtils.clamp((p - 0.1) / 0.14, 0, 1);
      const laptopCenterX = isMobile ? 0.3 : 2.0;
      targetX = THREE.MathUtils.lerp(0, laptopCenterX, zoomP) + pointer.x * 0.22;
      targetY = THREE.MathUtils.lerp(0.35, 0.32, zoomP) + pointer.y * 0.15;
      targetZ = THREE.MathUtils.lerp(6.3, 0.55, zoomP);

      lookX = THREE.MathUtils.lerp(0.6, laptopCenterX, zoomP);
      lookY = THREE.MathUtils.lerp(0.1, 0.3, zoomP);
      lookZ = THREE.MathUtils.lerp(0, -1.2, zoomP);
    } else {
      // Phase 2: Inside/Under the MacBook Pro — flying through the Journey Corridor
      const journeyP = (p - 0.24) / 0.76;
      targetZ = -1.0 - journeyP * 34.5;
      const swayX = isMobile ? 0 : Math.sin(journeyP * Math.PI * 2.5) * 0.85;
      targetX = swayX + pointer.x * 0.28;
      targetY = 0.2 + Math.cos(journeyP * Math.PI * 2) * 0.18 + pointer.y * 0.16;

      lookX = isMobile ? 0 : Math.sin(journeyP * Math.PI * 2.5) * 0.35;
      lookY = 0.05;
      lookZ = targetZ - 6.0;
    }

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, delta * 3.4);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, delta * 3.4);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, delta * 3.4);
    camera.lookAt(lookX, lookY, lookZ);
  });

  return <Line points={journeyRail} color="#c45d28" lineWidth={1.1} transparent opacity={0.22} />;
}

export default function StoryCanvas({ scrollProgress }) {
  return (
    <div className="canvas-backdrop" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0.35, 6.3], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={['#f7f4ee']} />
        <fog attach="fog" args={['#f7f4ee', 6.5, 16.5]} />

        <ambientLight intensity={1.45} />
        <directionalLight position={[5, 8, 7]} intensity={2.2} color="#fffaf2" />
        <pointLight position={[-4, 3, 5]} intensity={1.4} color="#c45d28" />
        <pointLight position={[4, 2, -12]} intensity={1.2} color="#0e7490" />
        <pointLight position={[-4, 2, -26]} intensity={1.2} color="#047857" />

        <CameraFlythroughRig scrollProgress={scrollProgress} />

        {/* Space Grey MacBook Pro (Closed -> Opens -> Zoom Inside) */}
        <SpaceGreyMacBookPro scrollProgress={scrollProgress} />

        {/* Journey Milestones Inside the MacBook World */}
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
