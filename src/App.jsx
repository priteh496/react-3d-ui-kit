import { useState } from "react";
import { motion } from "framer-motion";
import { InteractiveHero } from "./components/InteractiveHero";
import { PremiumCard } from "./components/PremiumCard";
import { LocationNode } from "./components/LocationNode";
import "./index.css";

// ─── Section wrapper ───────────────────────────────────────────────────────────
function Section({ id, children, style }) {
  return (
    <section
      id={id}
      style={{
        padding: "100px 24px",
        maxWidth: "1100px",
        margin: "0 auto",
        ...style,
      }}
    >
      {children}
    </section>
  );
}

// ─── Section header ────────────────────────────────────────────────────────────
function SectionHeader({ eyebrow, title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      style={{ textAlign: "center", marginBottom: "64px" }}
    >
      <span
        style={{
          display: "inline-block",
          padding: "4px 14px",
          borderRadius: "9999px",
          border: "1px solid #6ee7f755",
          background: "#6ee7f711",
          color: "#6ee7f7",
          fontSize: "0.75rem",
          fontFamily: "'DM Sans', sans-serif",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          marginBottom: "16px",
        }}
      >
        {eyebrow}
      </span>
      <h2
        style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: "clamp(1.8rem, 4vw, 3rem)",
          fontWeight: 800,
          color: "#fff",
          letterSpacing: "-0.03em",
          margin: "0 0 16px",
        }}
      >
        {title}
      </h2>
      {description && (
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "1rem",
            color: "rgba(255,255,255,0.5)",
            maxWidth: "520px",
            margin: "0 auto",
            lineHeight: 1.7,
          }}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}

// ─── Code snippet ──────────────────────────────────────────────────────────────
function CodeBlock({ code }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <div
      style={{
        position: "relative",
        background: "#0d0d1a",
        border: "1px solid rgba(110,231,247,0.15)",
        borderRadius: "12px",
        padding: "20px 24px",
        fontFamily: "'Fira Code', 'Courier New', monospace",
        fontSize: "0.85rem",
        color: "#a0f0fd",
        lineHeight: 1.7,
        overflow: "auto",
      }}
    >
      <pre style={{ margin: 0, whiteSpace: "pre-wrap", wordBreak: "break-all" }}>
        {code}
      </pre>
      <button
        onClick={copy}
        style={{
          position: "absolute",
          top: "12px",
          right: "12px",
          background: copied ? "#6ee7f722" : "rgba(255,255,255,0.06)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: "6px",
          padding: "4px 12px",
          color: copied ? "#6ee7f7" : "rgba(255,255,255,0.4)",
          fontSize: "0.75rem",
          cursor: "pointer",
          fontFamily: "'DM Sans', sans-serif",
          transition: "all 0.2s",
        }}
      >
        {copied ? "Copied!" : "Copy"}
      </button>
    </div>
  );
}

// ─── Navbar ────────────────────────────────────────────────────────────────────
function Navbar() {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: "0 32px",
        height: "60px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "rgba(5,5,16,0.75)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <span
        style={{
          fontFamily: "'Syne', sans-serif",
          fontWeight: 800,
          fontSize: "1.1rem",
          color: "#fff",
          letterSpacing: "-0.02em",
        }}
      >
        three<span style={{ color: "#6ee7f7" }}>lab</span>
      </span>

      <div style={{ display: "flex", gap: "28px" }}>
        {["Components", "Docs", "GitHub"].map((item) => (
          <a
            key={item}
            href="#"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.875rem",
              color: "rgba(255,255,255,0.5)",
              textDecoration: "none",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.target.style.color = "#fff")}
            onMouseLeave={(e) => (e.target.style.color = "rgba(255,255,255,0.5)")}
          >
            {item}
          </a>
        ))}
      </div>
    </nav>
  );
}

// ─── Main App ──────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div style={{ background: "#050510", minHeight: "100vh", color: "#fff" }}>
      <Navbar />

      {/* ── Hero ── */}
      <InteractiveHero
        headline="Plug-and-Play 3D Web Components"
        subline="Drop stunning WebGL experiences into any React app — zero Three.js expertise required."
        particleCount={5000}
        particleColor="#6ee7f7"
        accentColor="#a78bfa"
      />

      {/* ── Premium Card ── */}
      <Section id="cards">
        <SectionHeader
          eyebrow="PremiumCard"
          title="Depth that you can feel"
          description="Physics-based 3D tilt with multi-layer parallax and a dynamic shine effect. One component, infinite personality."
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "32px",
            justifyContent: "center",
          }}
        >
          <PremiumCard
            title="InteractiveHero"
            subtitle="Full-viewport particle field"
            badge="WebGL"
            glowColor="#6ee7f7"
            background="linear-gradient(135deg, #0a1628 0%, #0f2744 100%)"
          >
            <div style={{ fontSize: "3rem" }}>✦</div>
          </PremiumCard>

          <PremiumCard
            title="LocationNode"
            subtitle="3D globe with live pins"
            badge="Three.js"
            glowColor="#a78bfa"
            background="linear-gradient(135deg, #1a0a2e 0%, #2d1b4e 100%)"
          >
            <div style={{ fontSize: "3rem" }}>🌍</div>
          </PremiumCard>

          <PremiumCard
            title="PremiumCard"
            subtitle="Tilt, shine, parallax layers"
            badge="Motion"
            glowColor="#f97316"
            background="linear-gradient(135deg, #1a1200 0%, #2d2000 100%)"
          >
            <div style={{ fontSize: "3rem" }}>⬡</div>
          </PremiumCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{ marginTop: "56px" }}
        >
          <CodeBlock
            code={`import { PremiumCard } from '@three-lab/ui'

export default function MyPage() {
  return (
    <PremiumCard
      title="My Component"
      subtitle="Hover to feel the depth"
      glowColor="#6ee7f7"
      badge="NEW"
    >
      <img src="/logo.png" alt="logo" />
    </PremiumCard>
  )
}`}
          />
        </motion.div>
      </Section>

      {/* ── Globe ── */}
      <Section id="globe" style={{ paddingTop: "40px" }}>
        <SectionHeader
          eyebrow="LocationNode"
          title="Your world, rendered in 3D"
          description="An interactive globe component with floating location pins. Drag to rotate. Hover pins to reveal labels."
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <LocationNode
            color="#0a1f44"
            glowColor="#6ee7f7"
            rotationSpeed={0.12}
            distort={0.1}
            height="520px"
            showStars
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{ marginTop: "40px" }}
        >
          <CodeBlock
            code={`import { LocationNode } from '@three-lab/ui'

export default function MyPage() {
  return (
    <LocationNode
      glowColor="#6ee7f7"
      rotationSpeed={0.15}
      showStars
    />
  )
}`}
          />
        </motion.div>
      </Section>

      {/* ── Install CTA ── */}
      <Section id="install" style={{ textAlign: "center", paddingBottom: "120px" }}>
        <SectionHeader
          eyebrow="Quick Start"
          title="Three steps to 3D"
          description="From zero to a WebGL-powered page in under a minute."
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            maxWidth: "640px",
            margin: "0 auto",
          }}
        >
          {[
            "npm install @three-lab/ui three @react-three/fiber @react-three/drei framer-motion",
            `import { InteractiveHero } from '@three-lab/ui'`,
            `<InteractiveHero headline="Hello Three.js!" />`,
          ].map((cmd, i) => (
            <div key={i} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
              <span
                style={{
                  flexShrink: 0,
                  width: "28px",
                  height: "28px",
                  borderRadius: "50%",
                  background: "#6ee7f711",
                  border: "1px solid #6ee7f744",
                  color: "#6ee7f7",
                  fontSize: "0.8rem",
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginTop: "18px",
                }}
              >
                {i + 1}
              </span>
              <div style={{ flex: 1 }}>
                <CodeBlock code={cmd} />
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Footer */}
      <footer
        style={{
          borderTop: "1px solid rgba(255,255,255,0.06)",
          padding: "32px 24px",
          textAlign: "center",
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "0.8rem",
          color: "rgba(255,255,255,0.25)",
        }}
      >
        MIT Licensed · Built with React Three Fiber ·{" "}
        <a href="https://github.com/yourusername/three-lab" style={{ color: "#6ee7f755", textDecoration: "none" }}>
          Star us on GitHub ⭐
        </a>
      </footer>
    </div>
  );
}
