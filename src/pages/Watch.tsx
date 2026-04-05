import { useParams, useNavigate } from 'react-router-dom'
import { useEffect, useState, useRef } from 'react'
import { VideoPlayer } from '@/features/video/player/VideoPlayer'
import { VideoList } from '@/features/video/player/VideoList'
import { BottomSheet } from '@/components/BottomSheet'
import { mockVideos } from '@/data/mockVideos'
import { useVideoStore } from '@/store/videoStore'
import { Video } from '@/types/video'
import { useSwipeGesture } from '@/hooks/useSwipeGesture'

export const Watch = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { setCurrentVideo, setQueue } = useVideoStore()
  const [isSheetOpen, setIsSheetOpen] = useState(false)
  const infoSectionRef = useRef<HTMLDivElement>(null)

  const video = mockVideos.find((v) => v.id === id)

  const swipeGesture = useSwipeGesture({
    onSwipeUp: () => setIsSheetOpen(true),
    threshold: 30,
  })

  useEffect(() => {
    if (video) {
      setCurrentVideo(video)
      setQueue(mockVideos)
    }
  }, [video, setCurrentVideo, setQueue])

  useEffect(() => {
    const element = infoSectionRef.current
    if (!element) return

    element.addEventListener('touchstart', swipeGesture.onTouchStart)
    element.addEventListener('touchend', swipeGesture.onTouchEnd)

    return () => {
      element.removeEventListener('touchstart', swipeGesture.onTouchStart)
      element.removeEventListener('touchend', swipeGesture.onTouchEnd)
    }
  }, [swipeGesture])

  const handleVideoSelect = (selectedVideo: Video) => {
    navigate(`/watch/${selectedVideo.id}`)
    setIsSheetOpen(false)
  }

  const handleMinimize = () => {
    navigate('/')
  }

  if (!video) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-white">
        <div className="text-center">
          <h1 className="text-2xl mb-4">Video not found</h1>
          <button
            onClick={() => navigate('/')}
            className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-700"
          >
            Go Home
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black">
      <div className="aspect-video w-full">
        <VideoPlayer video={video} autoPlay onMinimize={handleMinimize} />
      </div>
      <div ref={infoSectionRef} className="p-4 bg-white relative">
        <div className="flex items-center justify-center mb-2">
          <div className="w-12 h-1 bg-gray-300 rounded-full" />
        </div>
        <h1 className="text-xl font-bold mb-2">{video.title}</h1>
        <p className="text-sm text-gray-600 mb-3">
          {video.views} views • {video.uploadedAt}
        </p>
        <button
          onClick={() => setIsSheetOpen(!isSheetOpen)}
          className="w-full py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
        >
          <span>{isSheetOpen ? 'Hide' : 'Show'} Video List</span>
          <svg
            className={`w-4 h-4 transition-transform ${isSheetOpen ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        <p className="text-xs text-gray-400 text-center mt-2">Swipe up for more videos</p>
      </div>

      <BottomSheet isOpen={isSheetOpen} onClose={() => setIsSheetOpen(false)}>
        <VideoList
          videos={mockVideos}
          currentVideoId={video.id}
          onVideoSelect={handleVideoSelect}
        />
      </BottomSheet>
    </div>
  )
}
