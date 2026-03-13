import { useRef, useState, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere, MeshDistortMaterial, Stars, Html } from "@react-three/drei";
import * as THREE from "three";
import { motion, AnimatePresence } from "framer-motion";

// ─── Earth-like Globe ──────────────────────────────────────────────────────────
function Globe({ color, glowColor, speed, distort }) {
  const globeRef = useRef();
  const atmosphereRef = useRef();

  useFrame(({ clock }) => {
    if (globeRef.current) {
      globeRef.current.rotation.y = clock.elapsedTime * speed;
    }
    if (atmosphereRef.current) {
      atmosphereRef.current.rotation.y = clock.elapsedTime * speed * 0.6;
    }
  });

  return (
    <group>
      {/* Core Globe */}
      <Sphere ref={globeRef} args={[1, 64, 64]}>
        <MeshDistortMaterial
          color={color}
          distort={distort}
          speed={1.5}
          roughness={0.4}
          metalness={0.1}
        />
      </Sphere>

      {/* Atmosphere glow (larger, wireframe-ish) */}
      <Sphere ref={atmosphereRef} args={[1.08, 32, 32]}>
        <meshBasicMaterial
          color={glowColor}
          transparent
          opacity={0.06}
          side={THREE.FrontSide}
        />
      </Sphere>

      {/* Outer pulse ring */}
      <PulseRing glowColor={glowColor} />

      {/* Location pins */}
      <LocationPin position={[0.6, 0.7, 0.75]} color="#f97316" label="San Francisco" />
      <LocationPin position={[-0.3, 0.5, 0.9]} color="#6ee7f7" label="New York" />
      <LocationPin position={[0.9, -0.1, 0.4]} color="#a78bfa" label="London" />
    </group>
  );
}

// ─── Pulse ring ────────────────────────────────────────────────────────────────
function PulseRing({ glowColor }) {
  const ringRef = useRef();
  useFrame(({ clock }) => {
    if (!ringRef.current) return;
    const s = 1 + Math.sin(clock.elapsedTime * 2) * 0.04;
    ringRef.current.scale.setScalar(s);
    ringRef.current.material.opacity = 0.12 + Math.sin(clock.elapsedTime * 2) * 0.06;
  });
  return (
    <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[1.25, 0.006, 8, 100]} />
      <meshBasicMaterial color={glowColor} transparent opacity={0.15} />
    </mesh>
  );
}

// ─── 3D map pin hovering on the sphere surface ─────────────────────────────────
function LocationPin({ position, color, label }) {
  const pinRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame(({ clock }) => {
    if (!pinRef.current) return;
    pinRef.current.position.y = position[1] + Math.sin(clock.elapsedTime * 2) * 0.03;
  });

  const norm = useMemo(() => {
    const v = new THREE.Vector3(...position).normalize().multiplyScalar(1.12);
    return [v.x, v.y, v.z];
  }, [position]);

  return (
    <group ref={pinRef} position={norm}>
      {/* Pin head */}
      <mesh
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[0.055, 16, 16]} />
        <meshStandardMaterial
          color={hovered ? "#ffffff" : color}
          emissive={color}
          emissiveIntensity={hovered ? 1.5 : 0.7}
          roughness={0.2}
          metalness={0.4}
        />
      </mesh>

      {/* Pin stake */}
      <mesh position={[0, -0.07, 0]}>
        <cylinderGeometry args={[0.008, 0.003, 0.1, 8]} />
        <meshStandardMaterial color={color} opacity={0.8} transparent />
      </mesh>

      {/* HTML label on hover */}
      <AnimatePresence>
        {hovered && (
          <Html distanceFactor={3} center>
            <motion.div
              initial={{ opacity: 0, y: 4, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              style={{
                background: "rgba(5,5,16,0.92)",
                border: `1px solid ${color}88`,
                borderRadius: "8px",
                padding: "4px 10px",
                fontSize: "11px",
                fontFamily: "'DM Sans', sans-serif",
                color: "#fff",
                whiteSpace: "nowrap",
                pointerEvents: "none",
                boxShadow: `0 4px 20px ${color}44`,
              }}
            >
              📍 {label}
            </motion.div>
          </Html>
        )}
      </AnimatePresence>
    </group>
  );
}

// ─── Public Component ──────────────────────────────────────────────────────────
/**
 * LocationNode
 * A spinning interactive 3D globe with clickable location pins.
 *
 * @param {string}  color         - Primary globe colour
 * @param {string}  glowColor     - Atmosphere / ring glow colour
 * @param {number}  rotationSpeed - Auto-rotation speed (default 0.15)
 * @param {number}  distort       - Mesh distortion amount 0–1 (default 0.12)
 * @param {string}  width         - Container CSS width
 * @param {string}  height        - Container CSS height
 * @param {boolean} showStars     - Render a starfield background
 */
export function LocationNode({
  color = "#0f3460",
  glowColor = "#6ee7f7",
  rotationSpeed = 0.15,
  distort = 0.12,
  width = "100%",
  height = "500px",
  showStars = true,
}) {
  return (
    <div
      style={{
        width,
        height,
        background: "#050510",
        borderRadius: "20px",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 3.2], fov: 50 }}
        gl={{ antialias: true, alpha: false }}
      >
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} color="#ffffff" />
        <pointLight position={[-5, -3, -5]} intensity={0.5} color={glowColor} />
        <pointLight position={[3, 4, 2]} intensity={0.4} color="#a78bfa" />

        {showStars && <Stars radius={10} depth={50} count={3000} factor={3} saturation={0} fade speed={0.5} />}

        <Globe
          color={color}
          glowColor={glowColor}
          speed={rotationSpeed}
          distort={distort}
        />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          rotateSpeed={0.5}
          autoRotate={false}
        />
      </Canvas>

      {/* Corner label */}
      <div
        style={{
          position: "absolute",
          bottom: "16px",
          left: "20px",
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "0.7rem",
          color: "rgba(255,255,255,0.3)",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          pointerEvents: "none",
        }}
      >
        Drag to rotate · Hover pins for info
      </div>
    </div>
  );
}

export default LocationNode;
