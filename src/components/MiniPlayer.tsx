import { useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate, useLocation } from 'react-router-dom'
import { useVideoStore } from '@/store/videoStore'

export const MiniPlayer = () => {
  const videoRef = useRef<HTMLVideoElement>(null)
  const navigate = useNavigate()
  const location = useLocation()
  const { currentVideo, isPlaying, isMiniPlayer, currentTime, togglePlay, closeMiniPlayer, setCurrentTime } = useVideoStore()

  const isWatchPage = location.pathname.startsWith('/watch')

  useEffect(() => {
    const video = videoRef.current
    if (!video || !currentVideo) return

    video.currentTime = currentTime

    const updateTime = () => setCurrentTime(video.currentTime)
    video.addEventListener('timeupdate', updateTime)

    if (isPlaying) {
      video.play()
    } else {
      video.pause()
    }

    return () => {
      video.removeEventListener('timeupdate', updateTime)
    }
  }, [isPlaying, currentVideo, currentTime, setCurrentTime])

  const handleExpand = () => {
    if (!currentVideo) return
    navigate(`/watch/${currentVideo.id}`)
  }

  const handleClose = (e: React.MouseEvent) => {
    e.stopPropagation()
    closeMiniPlayer()
  }

  const handlePlayPause = (e: React.MouseEvent) => {
    e.stopPropagation()
    togglePlay()
  }

  const shouldShow = isMiniPlayer && currentVideo && !isWatchPage

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      className="fixed bottom-20 left-4 right-4 md:left-auto md:right-4 md:w-80 bg-white rounded-lg shadow-2xl z-50 overflow-hidden cursor-pointer"
      onClick={handleExpand}
    >
      <div className="flex items-center gap-3 p-2">
        {/* Video Preview */}
        <div className="relative w-24 h-16 flex-shrink-0 bg-black rounded overflow-hidden">
          <video
            ref={videoRef}
            src={currentVideo.videoUrl}
            className="w-full h-full object-cover"
            muted
            playsInline
          />
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-sm line-clamp-1">{currentVideo.title}</h3>
          <p className="text-xs text-gray-600">{currentVideo.category}</p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={handlePlayPause}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            {isPlaying ? (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-0.5 bg-gray-200">
        <div
          className="h-full bg-red-600 transition-all"
          style={{ width: `${(currentTime / currentVideo.duration) * 100}%` }}
        />
      </div>
    </motion.div>
      )}
    </AnimatePresence>
  )
}
