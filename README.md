# Video Player App

A mobile-first video player application built with React, TypeScript, and Tailwind CSS.

## 🚀 Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Zustand** - State management
- **Framer Motion** - Animations and gestures

## 📁 Project Structure

```
src/
├── components/      # Shared UI components
├── features/        # Feature-based modules
│   └── video/
│       ├── player/  # Video player components
│       └── feed/    # Video feed components
├── hooks/           # Custom React hooks
├── store/           # Zustand stores
├── utils/           # Utility functions
├── types/           # TypeScript types
├── pages/           # Page components
└── assets/          # Static assets
```

## 🛠 Setup

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

4. Preview production build:
```bash
npm run preview
```

## 🎯 Features

### ✅ Completed
- ✅ Video Feed with categories
- ✅ Full-page video player with auto-play
- ✅ Custom video controls (play/pause, +10/-10 skip, seekbar)
- ✅ Drag-to-minimize player with mini player
- ✅ Bottom sheet video list with category filters
- ✅ Swipe gestures (swipe up for video list, drag down to minimize)
- ✅ Mobile-first responsive design
- ✅ Smooth animations using Framer Motion
- ✅ Persistent mini player across routes
- ✅ Controls auto-hide on idle

### 🚧 To Be Implemented
- [ ] Auto-play next video with countdown
- [ ] Infinite scroll on feed
- [ ] Picture-in-Picture API
- [ ] Double-tap seek gesture
- [ ] Skeleton loaders
- [ ] Virtualization for long lists

## 📝 Development Guidelines

See [CLAUDE.md](./CLAUDE.md) for code generation and architecture guidelines.
