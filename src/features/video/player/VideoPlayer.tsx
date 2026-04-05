import { useRef, useState, useEffect } from 'react'
import { PlayerControls } from './PlayerControls'
import { useVideoControls } from '@/hooks/useVideoControls'
import { useIdle } from '@/hooks/useIdle'
import { useVideoStore } from '@/store/videoStore'
import { Video } from '@/types/video'

interface VideoPlayerProps {
  video: Video
  autoPlay?: boolean
}

export const VideoPlayer = ({ video, autoPlay = true }: VideoPlayerProps) => {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const isIdle = useIdle(3000)
  const { handlePlayPause, handleSeek, handleSkip } = useVideoControls(videoRef)
  const { isPlaying, setIsPlaying } = useVideoStore()

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const updateTime = () => setCurrentTime(video.currentTime)
    const updateDuration = () => setDuration(video.duration)

    video.addEventListener('timeupdate', updateTime)
    video.addEventListener('loadedmetadata', updateDuration)

    if (autoPlay) {
      setIsPlaying(true)
    }

    return () => {
      video.removeEventListener('timeupdate', updateTime)
      video.removeEventListener('loadedmetadata', updateDuration)
    }
  }, [autoPlay, setIsPlaying])

  const showControls = !isIdle || !isPlaying

  return (
    <div className="relative w-full h-full bg-black">
      <video
        ref={videoRef}
        src={video.videoUrl}
        className="w-full h-full"
        onClick={handlePlayPause}
        playsInline
      />
      <PlayerControls
        isVisible={showControls}
        currentTime={currentTime}
        duration={duration}
        onPlayPause={handlePlayPause}
        onSeek={handleSeek}
        onSkip={handleSkip}
      />
    </div>
  )
}
