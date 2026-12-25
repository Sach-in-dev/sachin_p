import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export default function Portrait3DCard() {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [14, -14]), { stiffness: 180, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-14, 14]), { stiffness: 180, damping: 20 });
  const glareX = useSpring(useTransform(mouseX, [-0.5, 0.5], [15, 85]), { stiffness: 180, damping: 20 });
  const glareY = useSpring(useTransform(mouseY, [-0.5, 0.5], [15, 85]), { stiffness: 180, damping: 20 });

  const glareBg = useTransform(
    [glareX, glareY],
    ([x, y]) => `radial-gradient(circle at ${x}% ${y}%, rgba(255, 255, 255, 0.42) 0%, rgba(255, 255, 255, 0) 62%)`
  );

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div className="portrait-3d-stage">
      <motion.div
        ref={cardRef}
        className="portrait-3d-card"
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <div className="portrait-3d-inner" style={{ transform: 'translateZ(20px)' }}>
          <img
            src="/sachin-photo.jpg"
            alt="Sachin Yadav"
            className="portrait-3d-img"
          />
          <motion.div className="portrait-3d-glare" style={{ background: glareBg }} />
        </div>

        {/* Floating 3D Depth Badges */}
        <div
          className="portrait-3d-badge top-left font-mono-tech"
          style={{ transform: 'translateZ(48px)' }}
        >
          BINARY STITCH • 2023–NOW
        </div>

        <div
          className="portrait-3d-badge bottom-right font-mono-tech"
          style={{ transform: 'translateZ(56px)' }}
        >
          MCA &amp; BCA (8.7 CGPA)
        </div>
      </motion.div>
    </div>
  );
}
