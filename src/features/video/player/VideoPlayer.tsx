import { useRef, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { PlayerControls } from './PlayerControls'
import { useVideoControls } from '@/hooks/useVideoControls'
import { useIdle } from '@/hooks/useIdle'
import { useDragToMinimize } from '@/hooks/useDragToMinimize'
import { useVideoStore } from '@/store/videoStore'
import { Video } from '@/types/video'

interface VideoPlayerProps {
  video: Video
  autoPlay?: boolean
  onMinimize?: () => void
}

export const VideoPlayer = ({ video, autoPlay = true, onMinimize }: VideoPlayerProps) => {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const isIdle = useIdle(3000)
  const { handlePlayPause, handleSeek, handleSkip } = useVideoControls(videoRef)
  const { isPlaying, setIsPlaying, setCurrentTime: setGlobalTime } = useVideoStore()
  const { handleDragStart, handleDrag, handleDragEnd, dragY, scale, opacity } = useDragToMinimize(onMinimize)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const updateTime = () => {
      setCurrentTime(video.currentTime)
      setGlobalTime(video.currentTime)
    }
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
  }, [autoPlay, setIsPlaying, setGlobalTime])

  const showControls = !isIdle || !isPlaying

  return (
    <motion.div
      className="relative w-full h-full bg-black"
      drag="y"
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={0.2}
      onDragStart={handleDragStart}
      onDrag={handleDrag}
      onDragEnd={handleDragEnd}
      style={{
        scale,
        opacity,
        y: dragY,
      }}
    >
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
      {dragY > 50 && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-full text-sm">
          Release to minimize
        </div>
      )}
    </motion.div>
  )
}
