import { useParams, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { VideoPlayer } from '@/features/video/player/VideoPlayer'
import { mockVideos } from '@/data/mockVideos'
import { useVideoStore } from '@/store/videoStore'

export const Watch = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { setCurrentVideo, setQueue } = useVideoStore()

  const video = mockVideos.find((v) => v.id === id)

  useEffect(() => {
    if (video) {
      setCurrentVideo(video)
      setQueue(mockVideos)
    }
  }, [video, setCurrentVideo, setQueue])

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
        <VideoPlayer video={video} autoPlay />
      </div>
      <div className="p-4 bg-white">
        <h1 className="text-xl font-bold mb-2">{video.title}</h1>
        <p className="text-sm text-gray-600">
          {video.views} views • {video.uploadedAt}
        </p>
      </div>
    </div>
  )
}
