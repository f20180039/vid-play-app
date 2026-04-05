import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ProgressBar } from './ProgressBar'
import { formatDuration } from '@/utils/formatters'
import { useVideoStore } from '@/store/videoStore'

interface PlayerControlsProps {
  isVisible: boolean
  currentTime: number
  duration: number
  onPlayPause: () => void
  onSeek: (time: number) => void
  onSkip: (seconds: number) => void
}

export const PlayerControls = ({
  isVisible,
  currentTime,
  duration,
  onPlayPause,
  onSeek,
  onSkip,
}: PlayerControlsProps) => {
  const navigate = useNavigate()
  const { isPlaying, setMiniPlayer } = useVideoStore()

  const handleBack = () => {
    setMiniPlayer(true)
    navigate('/')
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/50 flex flex-col justify-between p-4"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between">
            <button
              onClick={handleBack}
              className="text-white p-2 hover:bg-white/20 rounded-full transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <p className="text-white text-sm opacity-70">Swipe down to minimize</p>
          </div>

          {/* Center Controls */}
          <div className="flex items-center justify-center gap-8">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => onSkip(-10)}
              className="text-white p-3 hover:bg-white/20 rounded-full transition-colors"
            >
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M11 18V6l-8.5 6 8.5 6zm.5-6l8.5 6V6l-8.5 6z" />
              </svg>
              <span className="absolute text-xs font-bold">-10</span>
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={onPlayPause}
              className="text-white p-4 bg-white/30 hover:bg-white/40 rounded-full transition-colors"
            >
              {isPlaying ? (
                <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                </svg>
              ) : (
                <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => onSkip(10)}
              className="text-white p-3 hover:bg-white/20 rounded-full transition-colors"
            >
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M4 18l8.5-6L4 6v12zm9-12v12l8.5-6L13 6z" />
              </svg>
              <span className="absolute text-xs font-bold">+10</span>
            </motion.button>
          </div>

          {/* Bottom Controls */}
          <div>
            <ProgressBar currentTime={currentTime} duration={duration} onSeek={onSeek} />
            <div className="flex items-center justify-between mt-2 text-white text-sm">
              <span>
                {formatDuration(Math.floor(currentTime))} / {formatDuration(Math.floor(duration))}
              </span>
              <button className="p-2 hover:bg-white/20 rounded transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z" />
                </svg>
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
