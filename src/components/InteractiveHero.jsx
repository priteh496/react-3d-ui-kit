import { useRef, useMemo, useCallback } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Points, PointMaterial, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion";

// ─── Particle Field ────────────────────────────────────────────────────────────
function ParticleField({
  count = 4000,
  color = "#6ee7f7",
  accentColor = "#a78bfa",
  mouseInfluenceRadius = 0.8,
  mouseStrength = 0.15,
}) {
  const pointsRef = useRef();
  const mouse = useRef({ x: 0, y: 0 });
  const { viewport } = useThree();

  // Generate initial particle positions + random velocities
  const [positions, velocities, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const c1 = new THREE.Color(color);
    const c2 = new THREE.Color(accentColor);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      // Distribute in a sphere-ish volume
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2.5 + Math.random() * 1.5;

      pos[i3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i3 + 2] = r * Math.cos(phi);

      vel[i3] = (Math.random() - 0.5) * 0.002;
      vel[i3 + 1] = (Math.random() - 0.5) * 0.002;
      vel[i3 + 2] = (Math.random() - 0.5) * 0.001;

      // Interpolate colors
      const t = Math.random();
      const mixed = c1.clone().lerp(c2, t);
      col[i3] = mixed.r;
      col[i3 + 1] = mixed.g;
      col[i3 + 2] = mixed.b;
    }
    return [pos, vel, col];
  }, [count, color, accentColor]);

  // Track mouse in normalised coords
  const handleMouseMove = useCallback(
    (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    },
    []
  );

  // Attach listener once
  useMemo(() => {
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const geo = pointsRef.current.geometry;
    const pos = geo.attributes.position.array;
    const t = state.clock.elapsedTime;

    // Mouse world position (project onto z=0 plane)
    const mx = (mouse.current.x * viewport.width) / 2;
    const my = (mouse.current.y * viewport.height) / 2;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      let x = pos[i3];
      let y = pos[i3 + 1];
      let z = pos[i3 + 2];

      // Gentle drift
      pos[i3] += velocities[i3] + Math.sin(t * 0.3 + i * 0.01) * 0.0008;
      pos[i3 + 1] += velocities[i3 + 1] + Math.cos(t * 0.2 + i * 0.015) * 0.0008;
      pos[i3 + 2] += velocities[i3 + 2];

      // Mouse repulsion / attraction
      const dx = x - mx;
      const dy = y - my;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < mouseInfluenceRadius) {
        const force = (1 - dist / mouseInfluenceRadius) * mouseStrength;
        pos[i3] += (dx / dist) * force;
        pos[i3 + 1] += (dy / dist) * force;
      }

      // Soft boundary — nudge back toward sphere
      const len = Math.sqrt(
        pos[i3] ** 2 + pos[i3 + 1] ** 2 + pos[i3 + 2] ** 2
      );
      if (len > 4.5) {
        pos[i3] *= 0.995;
        pos[i3 + 1] *= 0.995;
        pos[i3 + 2] *= 0.995;
      }
    }

    geo.attributes.position.needsUpdate = true;

    // Slow auto-rotation
    pointsRef.current.rotation.y = t * 0.04;
    pointsRef.current.rotation.x = Math.sin(t * 0.02) * 0.15;
  });

  return (
    <Points ref={pointsRef} positions={positions} colors={colors}>
      <PointMaterial
        transparent
        vertexColors
        size={0.025}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        opacity={0.85}
      />
    </Points>
  );
}

// ─── Ambient ring decoration ───────────────────────────────────────────────────
function RingDecor() {
  const ringRef = useRef();
  useFrame(({ clock }) => {
    if (!ringRef.current) return;
    ringRef.current.rotation.x = clock.elapsedTime * 0.12;
    ringRef.current.rotation.z = clock.elapsedTime * 0.07;
  });
  return (
    <mesh ref={ringRef}>
      <torusGeometry args={[2.8, 0.012, 16, 120]} />
      <meshBasicMaterial color="#6ee7f7" transparent opacity={0.18} />
    </mesh>
  );
}

// ─── Public Component ──────────────────────────────────────────────────────────
/**
 * InteractiveHero
 * A full-viewport 3D particle field that reacts to mouse movement.
 *
 * @param {string}  headline          - Large text displayed over the canvas
 * @param {string}  subline           - Smaller supporting text
 * @param {number}  particleCount     - Number of particles (default 4000)
 * @param {string}  particleColor     - Primary hex color for particles
 * @param {string}  accentColor       - Accent hex color for particles
 * @param {string}  backgroundColor   - Canvas background hex
 */
export function InteractiveHero({
  headline = "Built for the Web's Third Dimension",
  subline = "Drop-in 3D components that feel alive.",
  particleCount = 4000,
  particleColor = "#6ee7f7",
  accentColor = "#a78bfa",
  backgroundColor = "#050510",
}) {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        background: backgroundColor,
        overflow: "hidden",
      }}
    >
      {/* 3D Canvas */}
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 60 }}
        style={{ position: "absolute", inset: 0 }}
        gl={{ antialias: true, alpha: false }}
      >
        <ambientLight intensity={0.4} />
        <ParticleField
          count={particleCount}
          color={particleColor}
          accentColor={accentColor}
        />
        <RingDecor />
      </Canvas>

      {/* Overlay text */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
          zIndex: 10,
          textAlign: "center",
          padding: "0 24px",
        }}
      >
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "clamp(2rem, 6vw, 5rem)",
            fontWeight: 800,
            color: "#ffffff",
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
            maxWidth: "900px",
            textShadow: `0 0 80px ${particleColor}55`,
            margin: 0,
          }}
        >
          {headline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          style={{
            marginTop: "1.5rem",
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "clamp(1rem, 2vw, 1.3rem)",
            color: "rgba(255,255,255,0.6)",
            maxWidth: "520px",
          }}
        >
          {subline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          style={{
            marginTop: "2.5rem",
            padding: "0.75rem 2.25rem",
            borderRadius: "9999px",
            background: `linear-gradient(135deg, ${particleColor}22, ${accentColor}22)`,
            border: `1px solid ${particleColor}55`,
            color: "#fff",
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.9rem",
            letterSpacing: "0.05em",
            pointerEvents: "auto",
            cursor: "pointer",
            userSelect: "none",
          }}
        >
          npm install @three-lab/ui
        </motion.div>
      </div>
    </div>
  );
}

export default InteractiveHero;
