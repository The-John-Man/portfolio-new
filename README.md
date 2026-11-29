# John Manuel - Portfolio

Interactive 3D portfolio showcasing mechatronics projects with real-time WebGL rendering.

## Features

- 🎨 Dark theme with teal/purple accents
- 🤖 Cursor-tracking Bitmoji hero with HUD effects
- 📐 Three interactive 3D project scenes:
  - Tower of Hanoi gantry robot
  - 6-DOF robot arm with inverse kinematics
  - ARGUS target-tracking drone with lock-on HUD
- ⚡ Built with Next.js, React Three Fiber, and Tailwind CSS
- ♿ Fully keyboard accessible with reduced-motion support

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

- **Framework**: Next.js 14.2 with App Router
- **UI**: React 18.3, TypeScript, Tailwind CSS
- **3D**: React Three Fiber, drei, Three.js
- **Fonts**: Inter (sans), Space Mono (mono)

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout with fonts
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/
│   ├── scenes/            # 3D scenes for each project
│   │   ├── HeroScene.tsx
│   │   ├── HanoiScene.tsx
│   │   ├── ArmScene.tsx
│   │   └── ArgusScene.tsx
│   ├── stage/
│   │   └── Stage.tsx      # 3D canvas wrapper
│   └── ui/                # UI components
│       ├── Intro.tsx
│       ├── Index.tsx
│       └── Drawer.tsx
├── COPY.md                # Content review checklist
└── package.json
```

## Content Review

See [COPY.md](./COPY.md) for all content that needs verification and missing details.

## License

Private repository - all rights reserved.
