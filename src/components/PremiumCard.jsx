import { useRef, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

// ─── Helper ────────────────────────────────────────────────────────────────────
function clamp(val, min, max) {
  return Math.min(Math.max(val, min), max);
}

// ─── Shine layer rendered via CSS ─────────────────────────────────────────────
function ShineLayer({ mouseX, mouseY }) {
  const background = useTransform(
    [mouseX, mouseY],
    ([x, y]) =>
      `radial-gradient(circle at ${50 + x * 35}% ${50 + y * 35}%, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 65%)`
  );

  return (
    <motion.div
      style={{
        position: "absolute",
        inset: 0,
        borderRadius: "inherit",
        background,
        pointerEvents: "none",
        zIndex: 3,
      }}
    />
  );
}

// ─── Public Component ──────────────────────────────────────────────────────────
/**
 * PremiumCard
 * A 3-D tilt card with a parallax shine overlay.
 *
 * @param {ReactNode} children        - Card content
 * @param {string}    title           - Card title
 * @param {string}    subtitle        - Card subtitle
 * @param {string}    badge           - Small badge text (optional)
 * @param {string}    background      - CSS background of card face
 * @param {string}    glowColor       - Glow / border accent colour
 * @param {number}    maxTilt         - Max tilt angle in degrees (default 18)
 * @param {string}    width           - CSS width (default "320px")
 * @param {string}    height          - CSS height (default "420px")
 * @param {string}    className       - Extra class names
 */
export function PremiumCard({
  children,
  title = "Premium Component",
  subtitle = "Hover me to feel the depth",
  badge,
  background = "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
  glowColor = "#6ee7f7",
  maxTilt = 18,
  width = "320px",
  height = "420px",
  className = "",
}) {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  // Normalised mouse position: -1 … +1
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 22 };
  const springX = useSpring(rawX, springConfig);
  const springY = useSpring(rawY, springConfig);

  // Derived transforms
  const rotateY = useTransform(springX, [-1, 1], [-maxTilt, maxTilt]);
  const rotateX = useTransform(springY, [-1, 1], [maxTilt, -maxTilt]);

  // Parallax depth layers
  const layer1X = useTransform(springX, [-1, 1], [-12, 12]);
  const layer1Y = useTransform(springY, [-1, 1], [-12, 12]);
  const layer2X = useTransform(springX, [-1, 1], [-7, 7]);
  const layer2Y = useTransform(springY, [-1, 1], [-7, 7]);
  const layer3X = useTransform(springX, [-1, 1], [-4, 4]);
  const layer3Y = useTransform(springY, [-1, 1], [-4, 4]);

  const handleMouseMove = useCallback(
    (e) => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = clamp((e.clientX - rect.left) / rect.width, 0, 1) * 2 - 1;
      const y = clamp((e.clientY - rect.top) / rect.height, 0, 1) * 2 - 1;
      rawX.set(x);
      rawY.set(y);
    },
    [rawX, rawY]
  );

  const handleMouseLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
    setIsHovered(false);
  }, [rawX, rawY]);

  const shadowSpring = useSpring(
    useTransform(
      [springX, springY],
      ([x, y]) => `${-x * 18}px ${-y * 18}px 50px ${glowColor}55`
    ),
    springConfig
  );

  return (
    <div
      style={{
        perspective: "1200px",
        width,
        height,
        cursor: "pointer",
      }}
      className={className}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          width: "100%",
          height: "100%",
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          borderRadius: "20px",
          background,
          border: `1px solid ${glowColor}33`,
          boxShadow: isHovered
            ? `0 30px 80px rgba(0,0,0,0.5), 0 0 0 1px ${glowColor}44, inset 0 1px 0 rgba(255,255,255,0.1)`
            : `0 10px 40px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)`,
          transition: "box-shadow 0.3s ease",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Shine overlay */}
        <ShineLayer mouseX={springX} mouseY={springY} />

        {/* ── Layer 3 (back): ambient glow orbs ── */}
        <motion.div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 1,
            x: layer3X,
            y: layer3Y,
          }}
        >
          <div
            style={{
              position: "absolute",
              width: "250px",
              height: "250px",
              borderRadius: "50%",
              background: `radial-gradient(circle, ${glowColor}22 0%, transparent 70%)`,
              top: "-80px",
              right: "-80px",
            }}
          />
          <div
            style={{
              position: "absolute",
              width: "180px",
              height: "180px",
              borderRadius: "50%",
              background: `radial-gradient(circle, #a78bfa22 0%, transparent 70%)`,
              bottom: "40px",
              left: "-40px",
            }}
          />
        </motion.div>

        {/* ── Layer 2 (mid): badge + geometric accent ── */}
        <motion.div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 2,
            x: layer2X,
            y: layer2Y,
            padding: "28px",
          }}
        >
          {badge && (
            <span
              style={{
                display: "inline-block",
                padding: "4px 12px",
                borderRadius: "9999px",
                background: `${glowColor}22`,
                border: `1px solid ${glowColor}55`,
                color: glowColor,
                fontSize: "0.7rem",
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              {badge}
            </span>
          )}

          {/* Geometric line decoration */}
          <svg
            style={{ position: "absolute", top: 0, right: 0, opacity: 0.3 }}
            width="120"
            height="120"
            viewBox="0 0 120 120"
            fill="none"
          >
            <circle cx="100" cy="20" r="50" stroke={glowColor} strokeWidth="1" strokeDasharray="4 6" />
            <circle cx="100" cy="20" r="30" stroke={glowColor} strokeWidth="0.5" />
          </svg>
        </motion.div>

        {/* ── Layer 1 (front): title + content ── */}
        <motion.div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 4,
            x: layer1X,
            y: layer1Y,
            padding: "28px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
          }}
        >
          {children && (
            <div style={{ marginBottom: "16px", flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {children}
            </div>
          )}

          <div>
            <h3
              style={{
                margin: "0 0 6px",
                fontFamily: "'Syne', sans-serif",
                fontSize: "1.3rem",
                fontWeight: 700,
                color: "#ffffff",
                letterSpacing: "-0.02em",
              }}
            >
              {title}
            </h3>
            <p
              style={{
                margin: 0,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.875rem",
                color: "rgba(255,255,255,0.5)",
                lineHeight: 1.5,
              }}
            >
              {subtitle}
            </p>
          </div>

          {/* Bottom glow bar */}
          <div
            style={{
              marginTop: "20px",
              height: "2px",
              borderRadius: "1px",
              background: `linear-gradient(90deg, ${glowColor}, #a78bfa, transparent)`,
              opacity: isHovered ? 1 : 0.4,
              transition: "opacity 0.3s ease",
            }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}

export default PremiumCard;
