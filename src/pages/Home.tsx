import { VideoFeed } from '@/features/video/feed/VideoFeed'
import { mockVideos } from '@/data/mockVideos'

export const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="px-4 py-3">
          <h1 className="text-2xl font-bold text-gray-900">Video Player</h1>
        </div>
      </header>
      <main className="pt-4">
        <VideoFeed videos={mockVideos} />
      </main>
    </div>
  )
}
