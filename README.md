# GraphSpace 🚀

**The Future of Mathematical Visualization**

A hyper-advanced 3D graphing calculator that combines the elegance of Desmos with the power of university-level mathematics, wrapped in a stunning spaceship cockpit aesthetic.

![GraphSpace](https://img.shields.io/badge/GraphSpace-v1.0.0-00d9ff?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-16.0-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178c6?style=for-the-badge&logo=typescript)
![Three.js](https://img.shields.io/badge/Three.js-Enabled-049ef4?style=for-the-badge)

## ✨ Features

### 🎨 Stunning UI/UX
- **Dark Theme with Neon Accents**: Cyan, purple, and electric blue color scheme
- **Glassmorphism Effects**: Beautiful frosted glass panels with subtle glow
- **Spaceship Aesthetic**: Inspired by Interstellar and Star Trek interfaces
- **Smooth Animations**: Buttery 60fps animations using Framer Motion
- **Split Panel Layout**: Desmos-style equation panel + 3D visualization

### 📊 3D Graphing Capabilities
- **Multiple Equation Types**:
  - Explicit functions: `z = f(x,y)`
  - Implicit surfaces: `f(x,y,z) = 0`
  - Parametric equations (coming soon)
  - Vector fields (coming soon)

- **Interactive 3D Viewer**:
  - Orbit controls (rotate, pan, zoom)
  - Customizable camera presets
  - Dynamic grid with neon colors
  - Color-coded axes (X: Cyan, Y: Purple, Z: Green)
  - Real-time surface rendering

### 🎛️ Equation Management
- **Desmos-Style Interface**:
  - Multiple equations with individual colors
  - Visibility toggles per equation
  - Color picker with 8 neon preset colors
  - Expand/collapse for advanced options
  - Real-time equation validation
  - Error messages with helpful hints

### 🤖 AI Copilot
- Natural language equation input
- Mathematical concept explanations
- Equation suggestions and debugging
- Interactive chat interface
- Simulated responses (real AI integration coming soon)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd 3d-graphing-tool

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Development

Open [http://localhost:3000](http://localhost:3000) in your browser to see GraphSpace in action!

## 🛠️ Tech Stack

### Frontend Framework
- **Next.js 16**: React framework with App Router
- **TypeScript**: Type-safe development
- **React 19**: Latest React features

### 3D Graphics
- **React Three Fiber**: React renderer for Three.js
- **Three.js**: WebGL 3D library
- **@react-three/drei**: Useful helpers for R3F

### Mathematics
- **Math.js**: Advanced math expression parser and evaluator
- Supports complex equations, calculus, and linear algebra

### UI/Styling
- **Tailwind CSS v4**: Utility-first CSS with custom theme
- **Framer Motion**: Smooth, production-ready animations
- **Radix UI**: Accessible component primitives
- **Lucide Icons**: Beautiful icon library

### State Management
- **Zustand**: Lightweight state management

## 📁 Project Structure

```
3d-graphing-tool/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page (GraphSpace component)
│   └── globals.css         # Global styles and theme
├── components/
│   ├── 3d/
│   │   ├── GraphViewer.tsx    # Main 3D canvas
│   │   ├── GraphScene.tsx     # 3D scene manager
│   │   ├── Surface.tsx        # Surface mesh generator
│   │   ├── Axes.tsx           # 3D coordinate axes
│   │   └── LoadingSpinner.tsx # Loading state
│   ├── panels/
│   │   ├── EquationPanel.tsx  # Left sidebar with equations
│   │   ├── EquationItem.tsx   # Individual equation component
│   │   └── AICopilot.tsx      # AI assistant interface
│   ├── ui/
│   │   ├── button.tsx         # Button component
│   │   ├── input.tsx          # Input component
│   │   ├── slider.tsx         # Slider component
│   │   ├── switch.tsx         # Switch component
│   │   └── tabs.tsx           # Tabs component
│   └── GraphSpace.tsx      # Main app component
├── lib/
│   ├── utils.ts            # Utility functions (cn, debounce, etc.)
│   └── mathUtils.ts        # Math expression evaluation
├── store/
│   └── useGraphStore.ts    # Zustand global state
└── types/
    └── index.ts            # TypeScript type definitions
```

## 🎨 Design Philosophy

GraphSpace is built on three core principles:

1. **Beauty**: Every pixel matters. Stunning visuals that feel like 2030.
2. **Power**: University-level mathematics made accessible.
3. **Simplicity**: Complex features with intuitive UX.

### Color Palette
```css
Background:     #0a0a0f (Deep space black)
Surface:        #12121a (Dark panel)
Neon Cyan:      #00d9ff (Primary accent)
Neon Purple:    #a855f7 (Secondary accent)
Neon Green:     #22c55e (Success/Z-axis)
```

## 🎯 Example Equations

Try these beautiful equations to get started:

1. **Ripple Effect**: `sin(sqrt(x^2 + y^2))`
2. **Saddle Point**: `x^2 - y^2`
3. **Paraboloid**: `x^2 + y^2`
4. **Wave Interference**: `sin(x) * cos(y)`
5. **Mexican Hat**: `sin(sqrt(x^2 + y^2)) / (sqrt(x^2 + y^2) + 0.1)`

## 🔮 Roadmap

### Phase 1: Foundation ✅
- [x] Project setup and architecture
- [x] Basic UI with glassmorphism
- [x] 3D scene with grid and axes
- [x] Equation input panel
- [x] Surface rendering from equations
- [x] Color picker and visibility controls
- [x] AI Copilot UI

### Phase 2: Advanced Math (In Progress)
- [ ] Parameter sliders with animation
- [ ] Parametric equations
- [ ] Implicit surfaces
- [ ] Vector field visualization
- [ ] Multiple coordinate systems

### Phase 3: Calculus Features
- [ ] Partial derivatives visualization
- [ ] Gradient fields
- [ ] Tangent planes
- [ ] Integration visualizations
- [ ] Critical points finder

### Phase 4: Premium Features
- [ ] Export to PNG/STL
- [ ] Save/load graphs to cloud
- [ ] Shareable links
- [ ] LaTeX export
- [ ] Animation timeline
- [ ] VR mode

### Phase 5: AI Integration
- [ ] Connect to real AI API
- [ ] Natural language equation parsing
- [ ] Step-by-step solutions
- [ ] Interactive tutorials
- [ ] Equation recommendations

## 🤝 Contributing

Contributions are welcome! This project is designed to push the boundaries of mathematical visualization on the web.

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Inspired by Desmos for the equation panel UX
- Three.js community for amazing 3D graphics
- Math.js for powerful equation parsing
- The cyberpunk aesthetic movement

## 🌟 Why GraphSpace?

### vs. Desmos 2D
- ✅ Full 3D visualization
- ✅ University-level math support
- ✅ AI-powered assistance
- ✅ Modern, futuristic UI

### vs. Mathematica/MATLAB
- ✅ Free and open-source
- ✅ Web-based (no installation)
- ✅ Beautiful, intuitive UX
- ✅ Real-time interactivity

### vs. GeoGebra 3D
- ✅ Faster, smoother rendering
- ✅ Premium aesthetic
- ✅ AI copilot integration
- ✅ Built for the modern web

---

**Built with ❤️ for the future of mathematical visualization**

*Think Desmos meets spaceship cockpit meets university math lab.*
