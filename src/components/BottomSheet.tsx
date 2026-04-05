import { ReactNode } from 'react'
import { motion, PanInfo } from 'framer-motion'

interface BottomSheetProps {
  isOpen: boolean
  onClose: () => void
  children: ReactNode
  snapPoints?: number[]
}

export const BottomSheet = ({ isOpen, onClose, children, snapPoints = [0.3, 0.9] }: BottomSheetProps) => {
  const handleDragEnd = (_: any, info: PanInfo) => {
    if (info.velocity.y > 500 || info.offset.y > 100) {
      onClose()
    }
  }

  const height = `${snapPoints[isOpen ? 1 : 0] * 100}vh`

  return (
    <motion.div
      className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl z-40"
      initial={{ y: '100%' }}
      animate={{ y: isOpen ? 0 : `${(1 - snapPoints[0]) * 100}%` }}
      transition={{ type: 'spring', damping: 30, stiffness: 300 }}
      drag="y"
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={0.2}
      onDragEnd={handleDragEnd}
      style={{ height }}
    >
      {/* Drag Handle */}
      <div className="flex justify-center pt-3 pb-2 cursor-grab active:cursor-grabbing">
        <div className="w-12 h-1.5 bg-gray-300 rounded-full" />
      </div>

      {/* Content */}
      <div className="overflow-y-auto h-[calc(100%-2rem)] pb-20">
        {children}
      </div>
    </motion.div>
  )
}
