import { useState, useRef, MouseEvent, TouchEvent } from 'react'

interface ProgressBarProps {
  currentTime: number
  duration: number
  onSeek: (time: number) => void
}

export const ProgressBar = ({ currentTime, duration, onSeek }: ProgressBarProps) => {
  const [isDragging, setIsDragging] = useState(false)
  const progressRef = useRef<HTMLDivElement>(null)

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0

  const calculateTime = (clientX: number) => {
    if (!progressRef.current) return 0
    const rect = progressRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    const percentage = Math.max(0, Math.min(1, x / rect.width))
    return percentage * duration
  }

  const handleMouseDown = (e: MouseEvent) => {
    setIsDragging(true)
    onSeek(calculateTime(e.clientX))
  }

  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging) {
      onSeek(calculateTime(e.clientX))
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleTouchStart = (e: TouchEvent) => {
    setIsDragging(true)
    onSeek(calculateTime(e.touches[0].clientX))
  }

  const handleTouchMove = (e: TouchEvent) => {
    if (isDragging) {
      onSeek(calculateTime(e.touches[0].clientX))
    }
  }

  return (
    <div
      ref={progressRef}
      className="relative w-full h-1 bg-gray-600 rounded cursor-pointer group"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={() => setIsDragging(false)}
    >
      <div
        className="absolute top-0 left-0 h-full bg-red-600 rounded transition-all"
        style={{ width: `${progress}%` }}
      >
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-red-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
    </div>
  )
}
