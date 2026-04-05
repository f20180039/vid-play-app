import { useRef, useEffect, RefObject } from 'react'
import { useVideoStore } from '@/store/videoStore'

export const useVideoControls = (videoRef: RefObject<HTMLVideoElement>) => {
  const { isPlaying, setIsPlaying } = useVideoStore()

  useEffect(() => {
    if (!videoRef.current) return

    if (isPlaying) {
      videoRef.current.play()
    } else {
      videoRef.current.pause()
    }
  }, [isPlaying, videoRef])

  const handlePlayPause = () => {
    if (!videoRef.current) return
    setIsPlaying(!isPlaying)
  }

  const handleSeek = (time: number) => {
    if (!videoRef.current) return
    videoRef.current.currentTime = time
  }

  const handleSkip = (seconds: number) => {
    if (!videoRef.current) return
    videoRef.current.currentTime += seconds
  }

  return {
    handlePlayPause,
    handleSeek,
    handleSkip,
  }
}
