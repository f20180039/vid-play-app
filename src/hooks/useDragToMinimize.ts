import { useState } from 'react'
import { PanInfo } from 'framer-motion'
import { useVideoStore } from '@/store/videoStore'

export const useDragToMinimize = (onMinimize?: () => void) => {
  const [dragY, setDragY] = useState(0)
  const { setMiniPlayer, setCurrentTime } = useVideoStore()

  const handleDragStart = () => {
    setDragY(0)
  }

  const handleDrag = (_: any, info: PanInfo) => {
    // Only allow dragging down
    if (info.offset.y > 0) {
      setDragY(info.offset.y)
    }
  }

  const handleDragEnd = (_: any, info: PanInfo) => {
    const threshold = 150
    const velocity = info.velocity.y

    if (info.offset.y > threshold || velocity > 500) {
      // Minimize
      setMiniPlayer(true)
      if (onMinimize) {
        onMinimize()
      }
    }

    setDragY(0)
  }

  const scale = Math.max(0.85, 1 - dragY / 1000)
  const opacity = Math.max(0.5, 1 - dragY / 500)

  return {
    handleDragStart,
    handleDrag,
    handleDragEnd,
    dragY,
    scale,
    opacity,
  }
}
