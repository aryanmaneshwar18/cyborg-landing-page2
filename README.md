# ⚡ CYBORG — The Future Is No Longer Human

> A premium, cinematic cyberpunk landing page featuring AI-powered cybernetic intelligence themes. Built for national-level UI/UX competitions.

![Theme](https://img.shields.io/badge/Theme-Cyberpunk-00E5FF?style=for-the-badge&labelColor=050816)
![Tech](https://img.shields.io/badge/Stack-HTML%20%7C%20CSS%20%7C%20JS-6A5CFF?style=for-the-badge&labelColor=050816)
![License](https://img.shields.io/badge/License-MIT-A100FF?style=for-the-badge&labelColor=050816)

---

## 🎯 Overview

**CYBORG** is a world-class, fully responsive landing page that combines cinematic storytelling with cutting-edge web design. Every section is engineered for maximum visual impact, featuring:

- 🌌 **Full-screen animated hero** with particle effects, floating holograms, and a CSS-crafted cyborg illustration
- 💎 **Glassmorphism dashboard** with live-animated metrics, circular gauges, and a real-time activity log
- ⚡ **Interactive feature cards** with 3D tilt effects, gradient borders, and neon glow animations
- 📊 **Animated statistics** with smooth counter animations
- 🔗 **Technology timeline** with scroll-driven progress bar
- 🎭 **Custom cursor** with spotlight glow effect
- ✨ **50+ micro-interactions** including magnetic buttons, parallax scrolling, and typing animation

---

## 🎨 Design Philosophy

| Aspect | Approach |
|--------|----------|
| **Aesthetic** | Cyberpunk 2077 meets Apple minimalism |
| **Color Palette** | Deep space backgrounds with cyan, violet, and purple neon accents |
| **Typography** | Orbitron (headings), Space Grotesk (body), Poppins (UI) |
| **Animation** | Smooth, performant CSS & JS animations with reduced-motion support |
| **Layout** | CSS Grid & Flexbox, mobile-first responsive |

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **HTML5** | Semantic markup with ARIA labels |
| **CSS3** | Custom properties, animations, glassmorphism, grid |
| **Vanilla JavaScript** | Particles, scroll effects, counters, typing animation |
| **Google Fonts** | Orbitron, Space Grotesk, Poppins |

**No frameworks. No dependencies. No build step.**

---

## 📁 Project Structure

```
cyborg-landing/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # Complete stylesheet (~2000+ lines)
├── js/
│   └── main.js         # Interactive features (~600+ lines)
└── README.md           # This file
```

---

## 🚀 Getting Started

### Quick Start

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/cyborg-landing.git
   cd cyborg-landing
   ```

2. **Open in browser:**
   ```bash
   # Option 1: Direct open
   open index.html        # macOS
   start index.html       # Windows

   # Option 2: Live Server (recommended)
   npx serve .
   # or
   npx live-server .
   ```

3. **Visit** `http://localhost:3000` (or the port shown)

### VS Code Live Server

1. Install the **Live Server** extension
2. Right-click `index.html` → **Open with Live Server**

---

## 📐 Page Sections

| # | Section | Description |
|---|---------|-------------|
| 1 | **Navbar** | Transparent → glassmorphism on scroll, animated logo, mobile hamburger |
| 2 | **Hero** | Particle canvas, typing animation, SVG cyborg with orbiting rings |
| 3 | **Features** | 4 cards with tilt effect: AI Brain, Neural Link, Quantum Processor, Cyber Security |
| 4 | **Timeline** | 5-phase technology evolution with scroll-driven progress |
| 5 | **Dashboard** | Glass panels with animated bars, circular gauges, live activity log |
| 6 | **Statistics** | Animated counters: 98% accuracy, 250+ nodes, 1M+ connections, 24/7 monitoring |
| 7 | **Testimonials** | 3 futuristic cards with hover effects |
| 8 | **CTA** | "Join The Evolution" with pulsing neon button |
| 9 | **Footer** | Social links, navigation, copyright |

---

## ✨ Animations & Interactions

- **Particle System** — Canvas-based with connected nodes
- **Custom Cursor** — Glow spotlight following mouse movement
- **Typing Animation** — Cycles through: HUMAN → ORDINARY → LIMITED → THE SAME
- **3D Tilt Cards** — Mouse-tracking perspective transform
- **Magnetic Buttons** — Subtle attraction toward cursor
- **Scroll Fade-ups** — Intersection Observer with staggered delays
- **Dashboard Gauges** — SVG circular progress animation
- **Counter Animation** — Smooth easeOutQuad counting
- **Timeline Progress** — Scroll-driven line fill
- **Parallax** — Multi-layer depth effect
- **Neon Pulse** — CSS keyframe glow animations
- **Activity Log** — Auto-updating with new entries every 4 seconds

---

## 📱 Responsive Breakpoints

| Breakpoint | Layout |
|-----------|--------|
| `> 1024px` | Full desktop with 2-column hero |
| `768px – 1024px` | Tablet with stacked hero, 2-col stats |
| `480px – 768px` | Mobile with hamburger nav, single column |
| `< 480px` | Small mobile with vertical stats |

---

## ♿ Accessibility

- ✅ Semantic HTML5 elements (`<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- ✅ ARIA labels on all interactive elements
- ✅ `aria-hidden="true"` on decorative elements
- ✅ Keyboard navigable (all interactive elements are focusable)
- ✅ `prefers-reduced-motion` support
- ✅ Color contrast ratios meeting WCAG standards
- ✅ Screen reader compatible

---

## ⚡ Performance

- ✅ Zero external dependencies (no jQuery, no frameworks)
- ✅ Optimized animations with `requestAnimationFrame`
- ✅ Passive event listeners for scroll performance
- ✅ `will-change` hints for GPU-accelerated transforms
- ✅ Intersection Observer for lazy initialization
- ✅ Debounced resize handlers
- ✅ SVG icons (no image downloads required)
- ✅ CSS containment for layout performance

---

## 🌐 Deployment

### GitHub Pages

1. Push to GitHub
2. Go to **Settings → Pages**
3. Select source branch → **Save**
4. Site will be live at `https://your-username.github.io/cyborg-landing/`

### Netlify

1. Drag & drop the project folder to [Netlify Drop](https://app.netlify.com/drop)
2. Or connect your GitHub repo for continuous deployment

### Vercel

```bash
npx vercel deploy
```

---

## 🎨 Color Palette

| Swatch | Name | Hex | Usage |
|--------|------|-----|-------|
| ![#050816](https://via.placeholder.com/16/050816/050816.png) | Deep Space | `#050816` | Background |
| ![#00E5FF](https://via.placeholder.com/16/00E5FF/00E5FF.png) | Neon Cyan | `#00E5FF` | Primary accent, CTAs |
| ![#6A5CFF](https://via.placeholder.com/16/6A5CFF/6A5CFF.png) | Electric Violet | `#6A5CFF` | Secondary accent |
| ![#A100FF](https://via.placeholder.com/16/A100FF/A100FF.png) | Cyber Purple | `#A100FF` | Accent highlights |

---

## 📄 License

MIT License — feel free to use, modify, and distribute.

---

## 🏆 Built for Competition

This project is designed to meet the highest standards of UI/UX design competitions:

- **Visual storytelling** through cohesive cyberpunk narrative
- **Premium aesthetic** rivaling industry-leading design agencies
- **Technical excellence** with clean, well-documented code
- **Accessibility-first** approach without compromising aesthetics
- **Performance-optimized** for sub-second loading times

---

<div align="center">

**⚡ CYBORG LABS — Engineering the Future ⚡**

*The future is no longer human.*

</div>
