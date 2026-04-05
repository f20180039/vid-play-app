import { create } from 'zustand'
import { Video } from '@/types/video'

interface VideoState {
  currentVideo: Video | null
  isPlaying: boolean
  isMiniPlayer: boolean
  queue: Video[]
  setCurrentVideo: (video: Video) => void
  togglePlay: () => void
  setIsPlaying: (playing: boolean) => void
  setMiniPlayer: (mini: boolean) => void
  setQueue: (videos: Video[]) => void
}

export const useVideoStore = create<VideoState>((set) => ({
  currentVideo: null,
  isPlaying: false,
  isMiniPlayer: false,
  queue: [],
  setCurrentVideo: (video) => set({ currentVideo: video, isPlaying: true }),
  togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
  setIsPlaying: (playing) => set({ isPlaying: playing }),
  setMiniPlayer: (mini) => set({ isMiniPlayer: mini }),
  setQueue: (videos) => set({ queue: videos }),
}))
