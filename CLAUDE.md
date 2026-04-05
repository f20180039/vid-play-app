# Claude Code Generation Guidelines

## 🎯 Goal
Optimize code generation quality and token usage for this mobile-first video player app.

## 📌 Coding Principles

- Prefer small reusable components (under 200 lines per file)
- Avoid duplication - extract common logic
- Use hooks for logic reuse
- Separate UI (presentational components) from logic (hooks/services)
- Keep components focused on single responsibility

## 🔧 Token Optimization Rules

- **DO NOT** generate large files in one go
- Generate code feature-by-feature incrementally
- Avoid repeating code already written
- Prefer incremental updates over rewrites
- Use placeholders instead of repeating long data
- Summarize instead of reprinting unchanged code

## 📤 Output Strategy

- When modifying files → show only diffs or updated sections
- When creating new files → keep them minimal and focused
- Avoid unnecessary comments or verbose explanations
- Prioritize code over explanation
- Ask for confirmation after major steps

## 🏗 Architecture Rules

- Use feature-based folder structure (already set up in `/src/features`)
- Keep state centralized in Zustand (`/src/store`)
- UI components must be dumb/presentational when possible
- Business logic goes into hooks (`/src/hooks`) or services
- Types go in `/src/types`

## ⚡ Performance Rules

- Avoid unnecessary re-renders (use React.memo, useMemo, useCallback wisely)
- Use memoization where needed
- Prefer CSS transforms over layout changes
- Lazy load heavy components
- Use virtualization for long lists (React Virtual or similar)
- Implement Intersection Observer for lazy loading

## 🎨 Tech Stack

- React + TypeScript + Vite
- TailwindCSS for styling
- React Router for navigation
- Zustand for state management
- Framer Motion for animations and gestures
- Mobile-first responsive design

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
