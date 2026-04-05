# Feature Documentation

## 🎬 Video Player App - Complete Feature List

### 1. Home Page - Video Feed

**Route:** `/`

**Features:**
- Video cards grouped by category (Technology, Gaming, Music, Sports, Education, Entertainment)
- Responsive grid layout (1-4 columns based on screen size)
- Each card displays:
  - Thumbnail image
  - Video title
  - Duration badge (bottom-right)
  - Category badge (top-left)
  - View count and upload time
- Hover effects with shadow elevation
- Lazy-loaded images for performance
- Click any video → navigates to watch page

**Mobile UX:**
- Single column layout
- Touch-optimized tap targets
- Smooth scroll

---

### 2. Full-Page Video Player

**Route:** `/watch/:id`

**Features:**
- Auto-play on load
- HTML5 video element with custom controls
- Aspect ratio preserved (16:9)

**Custom Controls:**
- **Play/Pause** - Large center button
- **Skip ±10 seconds** - Buttons with animations
- **Seekable progress bar** - Click/drag to any position
- **Time display** - Shows current/total time
- **Fullscreen toggle** - Bottom-right button
- **Auto-hide** - Controls fade after 3 seconds of inactivity
- **Back button** - Top-left, minimizes video

**Visual Feedback:**
- Gradient overlay (black → transparent → black)
- Scale animation on button taps
- Red progress bar with hover indicator
- "Release to minimize" hint when dragging

**Gestures:**
- **Click video** → play/pause
- **Drag down** → minimize to mini player
- **Mouse/touch progress bar** → seek

---

### 3. Drag-to-Minimize Player

**How it works:**
1. While watching a video, drag down on the video player
2. Video shrinks and fades as you drag
3. Release after ~150px drag → minimizes
4. Video continues playing in mini player

**Visual feedback:**
- Scale reduction (1.0 → 0.85)
- Opacity fade (1.0 → 0.5)
- "Release to minimize" text appears

**Alternative:**
- Click back button in top-left of controls

---

### 4. Mini Player (Persistent)

**Location:** Bottom-left on mobile, bottom-right on desktop

**Features:**
- **Video preview** - Small thumbnail continues playing (muted)
- **Title & category** - Text info
- **Play/Pause button** - Toggle playback
- **Close button** - Dismisses mini player
- **Progress bar** - Thin red bar at bottom
- **Click anywhere** → expands back to full player

**Persistence:**
- Follows you across all routes
- Maintains playback position
- Syncs state with full player
- Only hides on watch page (full player)

**Animations:**
- Slide up from bottom on minimize
- Fade in/out
- Smooth position transitions

---

### 5. Bottom Sheet Video List

**Trigger:**
- Click "Show Video List" button
- Swipe up on video info section

**Features:**
- "Up Next" heading
- **Category filter chips** - Horizontal scrollable
  - All, Technology, Gaming, Music, Sports, Education, Entertainment
  - Active chip highlighted in blue
- **Video list items:**
  - Thumbnail with duration badge
  - Title (2 lines max)
  - Category badge
  - View count
  - Active video highlighted in blue
- **Draggable handle** - Visual affordance
- **Snap points** - 30% and 90% screen height

**Interactions:**
- **Click video** → switches video instantly
- **Swipe down** → closes sheet
- **Drag handle** → resize or close
- **Filter by category** → updates list

**Animations:**
- Spring animation on open/close
- Smooth drag following
- Elastic drag constraints

---

### 6. Swipe Gestures

**Swipe Up (on video info):**
- Opens bottom sheet with video list
- 30px threshold
- Works on touch devices

**Drag Down (on video player):**
- Minimizes to mini player
- 150px threshold or 500px/s velocity
- Visual feedback during drag

---

## 🎨 Design System

### Colors
- **Primary:** Blue-600 (#2563EB)
- **Accent:** Red-600 (#DC2626) - progress bars
- **Background:** Gray-50 (#F9FAFB)
- **Text:** Gray-900 (primary), Gray-600 (secondary)

### Typography
- **System font stack** - Optimized for each platform
- **Headers:** Bold, 1.25-2rem
- **Body:** Regular, 0.875-1rem
- **Captions:** 0.75rem

### Spacing
- Consistent 0.25rem (4px) increments
- Mobile: 1rem (16px) padding
- Desktop: 1-1.5rem padding

### Shadows
- Card: shadow-sm (hover: shadow-md)
- Bottom sheet: shadow-2xl
- Mini player: shadow-2xl

---

## 🚀 Performance Optimizations

1. **Lazy loading** - Images load as they enter viewport
2. **Memoization** - Category filtering cached
3. **CSS transforms** - Hardware-accelerated animations
4. **Debounced events** - Idle detection, drag handlers
5. **Code splitting** - React Router lazy loading ready

---

## 📱 Mobile-First Features

- Touch-optimized tap targets (min 44x44px)
- Swipe gestures throughout
- Native video controls disabled (custom UI)
- Responsive grid layouts
- Bottom-sheet modal pattern
- Drag-to-dismiss interactions
- Persistent mini player
- Optimized for thumb zones

---

## 🎯 User Flows

### Flow 1: Discover & Watch
1. Land on home page
2. Scroll through categorized videos
3. Click video card
4. Video auto-plays
5. Controls appear, then hide after 3s
6. Watch video

### Flow 2: Browse While Watching
1. While watching, swipe up
2. Bottom sheet appears
3. Filter by category
4. Click different video
5. Video switches instantly
6. Sheet closes

### Flow 3: Multitask with Mini Player
1. While watching, drag down on video
2. Video minimizes to corner
3. Navigate to home page
4. Mini player follows
5. Browse feed while video plays
6. Click mini player to restore

---

## 🛠 Technical Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **Framer Motion** - Animations & gestures
- **Zustand** - State management
- **React Router** - Navigation

---

## 📐 Architecture

### State Management (Zustand)
```typescript
{
  currentVideo: Video | null
  isPlaying: boolean
  isMiniPlayer: boolean
  queue: Video[]
  currentTime: number
}
```

### Component Structure
- **Presentational** - VideoCard, VideoListItem, ProgressBar
- **Container** - VideoFeed, VideoList, VideoPlayer
- **Layout** - BottomSheet, MiniPlayer
- **Pages** - Home, Watch

### Custom Hooks
- `useVideoControls` - Video playback logic
- `useIdle` - Inactivity detection
- `useSwipeGesture` - Touch gesture handling
- `useDragToMinimize` - Drag-to-minimize logic
