<div align="center">

<img src="public/favicon.svg" width="72" alt="three-lab logo" />

# `three-lab/ui`

### Plug-and-Play 3D Web Components for React

**Drop stunning WebGL experiences into any React app — zero Three.js expertise required.**

[![npm version](https://img.shields.io/npm/v/@three-lab/ui?color=6ee7f7&style=flat-square)](https://www.npmjs.com/package/@three-lab/ui)
[![npm downloads](https://img.shields.io/npm/dm/@three-lab/ui?color=a78bfa&style=flat-square)](https://www.npmjs.com/package/@three-lab/ui)
[![GitHub Stars](https://img.shields.io/github/stars/yourusername/three-lab?color=f97316&style=flat-square)](https://github.com/yourusername/three-lab)
[![License: MIT](https://img.shields.io/badge/License-MIT-white?style=flat-square)](LICENSE)

[**Live Demo →**]([https://three-lab.vercel.app](https://three-lab-ui.netlify.app/)) · [NPM Package](https://www.npmjs.com/package/@three-lab/ui) · [Report Bug](https://github.com/yourusername/three-lab/issues) · [Request Feature](https://github.com/yourusername/three-lab/issues)

![three-lab demo](https://via.placeholder.com/900x480/050510/6ee7f7?text=Live+Demo+Screenshot)

</div>

---

## ✨ Why three-lab/ui?

Most 3D libraries demand deep Three.js knowledge. **three-lab/ui** ships self-contained, production-ready 3D components with sensible defaults. Import one line, get a breathtaking WebGL effect.

| Component | Description |
|---|---|
| `<InteractiveHero />` | Full-viewport particle field that reacts to mouse movement |
| `<PremiumCard />` | Physics-based 3D tilt card with parallax layers and shine |
| `<LocationNode />` | Interactive 3D globe with floating location pins |

---

## 🚀 Quick Start

**Step 1 — Install**

```bash
npm install @three-lab/ui three @react-three/fiber @react-three/drei framer-motion
```

**Step 2 — Import**

```jsx
import { InteractiveHero, PremiumCard, LocationNode } from '@three-lab/ui'
```

**Step 3 — Use**

```jsx
export default function MyPage() {
  return <InteractiveHero headline="Hello Three.js!" />
}
```

That's it. No shaders. No scene setup. No camera boilerplate.

---

## 📦 Components

### `<InteractiveHero />`

A full-viewport 3D particle field that smoothly reacts to mouse movement. Perfect for hero sections.

```jsx
import { InteractiveHero } from '@three-lab/ui'

<InteractiveHero
  headline="Built for the Web's Third Dimension"
  subline="Drop-in 3D components that feel alive."
  particleCount={4000}
  particleColor="#6ee7f7"
  accentColor="#a78bfa"
  backgroundColor="#050510"
/>
```

| Prop | Type | Default | Description |
|---|---|---|---|
| `headline` | `string` | `"Built for…"` | Large text over canvas |
| `subline` | `string` | `"Drop-in…"` | Supporting subtitle |
| `particleCount` | `number` | `4000` | Number of particles |
| `particleColor` | `string` | `"#6ee7f7"` | Primary particle colour |
| `accentColor` | `string` | `"#a78bfa"` | Accent particle colour |
| `backgroundColor` | `string` | `"#050510"` | Canvas background |

---

### `<PremiumCard />`

A 3D tilt card with mouse-tracked shine and multi-layer parallax. Drop any content inside it.

```jsx
import { PremiumCard } from '@three-lab/ui'

<PremiumCard
  title="My Component"
  subtitle="Hover to feel the depth"
  badge="NEW"
  glowColor="#6ee7f7"
  background="linear-gradient(135deg, #0a1628, #0f2744)"
  maxTilt={18}
  width="320px"
  height="420px"
>
  <img src="/logo.svg" alt="logo" />
</PremiumCard>
```

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `string` | `"Premium Component"` | Card title |
| `subtitle` | `string` | `"Hover me…"` | Card subtitle |
| `badge` | `string` | `undefined` | Small badge label |
| `background` | `string` | dark gradient | CSS background of card |
| `glowColor` | `string` | `"#6ee7f7"` | Glow and border accent |
| `maxTilt` | `number` | `18` | Max tilt in degrees |
| `width` | `string` | `"320px"` | CSS width |
| `height` | `string` | `"420px"` | CSS height |

---

### `<LocationNode />`

A spinning interactive 3D globe with hoverable location pins and a starfield background.

```jsx
import { LocationNode } from '@three-lab/ui'

<LocationNode
  color="#0a1f44"
  glowColor="#6ee7f7"
  rotationSpeed={0.15}
  distort={0.12}
  height="500px"
  showStars={true}
/>
```

| Prop | Type | Default | Description |
|---|---|---|---|
| `color` | `string` | `"#0f3460"` | Globe base colour |
| `glowColor` | `string` | `"#6ee7f7"` | Atmosphere glow |
| `rotationSpeed` | `number` | `0.15` | Auto-rotation speed |
| `distort` | `number` | `0.12` | Mesh distortion (0–1) |
| `height` | `string` | `"500px"` | Container height |
| `showStars` | `boolean` | `true` | Render starfield background |

---

## 🏗️ Project Structure

```
three-lab/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── InteractiveHero.jsx   ← Particle field hero
│   │   ├── PremiumCard.jsx       ← 3D tilt card
│   │   └── LocationNode.jsx      ← Interactive globe
│   ├── App.jsx                   ← Demo landing page
│   ├── main.jsx                  ← React entry point
│   ├── index.css                 ← Global styles
│   └── index.js                  ← Library exports
├── index.html
├── package.json
├── vite.config.js                ← Dev / demo build
├── vite.lib.config.js            ← Library build
└── README.md
```

---

## 🛠️ Local Development

```bash
# Clone the repo
git clone https://github.com/yourusername/three-lab.git
cd three-lab

# Install dependencies
npm install

# Start the demo dev server (localhost:3000)
npm run dev

# Build the library for publishing
npm run build:lib
```

---

## 🤝 Contributing

Contributions are what make open source amazing. All PRs are warmly welcomed!

1. Fork the project
2. Create your feature branch: `git checkout -b feat/AmazingComponent`
3. Commit your changes: `git commit -m 'feat: add AmazingComponent'`
4. Push to the branch: `git push origin feat/AmazingComponent`
5. Open a Pull Request

**Ideas for new components:** `<AudioVisualizer />`, `<FloatingText3D />`, `<MorphingShape />`, `<PortalEffect />` — the 3D web is your canvas.

Please read [CONTRIBUTING.md](CONTRIBUTING.md) and ensure your code follows the existing style (Prettier + ESLint configs included).

---

## 📄 License

Distributed under the **MIT License**. See [LICENSE](LICENSE) for more information.

---

<div align="center">

Made with ♥ and WebGL · Give it a ⭐ if it saved you a week of Three.js tutorials!

</div>
