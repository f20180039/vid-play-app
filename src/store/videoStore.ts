import { create } from 'zustand'
import { Video } from '@/types/video'

interface VideoState {
  currentVideo: Video | null
  isPlaying: boolean
  isMiniPlayer: boolean
  queue: Video[]
  currentTime: number
  setCurrentVideo: (video: Video) => void
  togglePlay: () => void
  setIsPlaying: (playing: boolean) => void
  setMiniPlayer: (mini: boolean) => void
  setQueue: (videos: Video[]) => void
  setCurrentTime: (time: number) => void
  closeMiniPlayer: () => void
}

export const useVideoStore = create<VideoState>((set) => ({
  currentVideo: null,
  isPlaying: false,
  isMiniPlayer: false,
  queue: [],
  currentTime: 0,
  setCurrentVideo: (video) => set({ currentVideo: video, isPlaying: true, isMiniPlayer: false }),
  togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
  setIsPlaying: (playing) => set({ isPlaying: playing }),
  setMiniPlayer: (mini) => set({ isMiniPlayer: mini }),
  setQueue: (videos) => set({ queue: videos }),
  setCurrentTime: (time) => set({ currentTime: time }),
  closeMiniPlayer: () => set({ currentVideo: null, isMiniPlayer: false, isPlaying: false }),
}))
