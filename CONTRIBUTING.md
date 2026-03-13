# Contributing to three-lab/ui

Thank you for your interest! Here's how to get started.

## Development Setup

```bash
git clone https://github.com/yourusername/three-lab.git
cd three-lab
npm install
npm run dev
```

## Adding a New Component

1. Create `src/components/YourComponent.jsx`
2. Export it from `src/index.js`
3. Add a demo section in `src/App.jsx`
4. Document props in the README

## Component Guidelines

- **Zero required peer knowledge** — components should work with sensible defaults
- **Full prop documentation** — every configurable value must be documented
- **Performance-first** — use `useMemo`, `useRef`, and avoid unnecessary re-renders
- **Accessible** — provide meaningful `aria-label` where applicable
- **Responsive** — use `clamp()` for typography, fluid units for sizing

## Commit Style

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add FloatingText3D component
fix: resolve particle memory leak on unmount
docs: update LocationNode prop table
```

## Pull Request Process

1. Ensure `npm run lint` passes with no errors
2. Include a screenshot or screen recording of new visual components
3. Update README.md with new prop tables if applicable
