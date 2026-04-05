import { useRef, useEffect } from 'react'

interface SwipeGestureOptions {
  onSwipeUp?: () => void
  onSwipeDown?: () => void
  threshold?: number
}

export const useSwipeGesture = ({
  onSwipeUp,
  onSwipeDown,
  threshold = 50,
}: SwipeGestureOptions) => {
  const touchStartY = useRef<number | null>(null)

  const handleTouchStart = (e: TouchEvent) => {
    touchStartY.current = e.touches[0].clientY
  }

  const handleTouchEnd = (e: TouchEvent) => {
    if (touchStartY.current === null) return

    const touchEndY = e.changedTouches[0].clientY
    const diff = touchStartY.current - touchEndY

    if (Math.abs(diff) > threshold) {
      if (diff > 0 && onSwipeUp) {
        onSwipeUp()
      } else if (diff < 0 && onSwipeDown) {
        onSwipeDown()
      }
    }

    touchStartY.current = null
  }

  return {
    onTouchStart: handleTouchStart,
    onTouchEnd: handleTouchEnd,
  }
}
