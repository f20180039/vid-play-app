import { Video } from '@/types/video'
import { VideoCard } from '@/components/VideoCard'
import { groupByCategory } from '@/utils/formatters'

interface VideoFeedProps {
  videos: Video[]
}

export const VideoFeed = ({ videos }: VideoFeedProps) => {
  const groupedVideos = groupByCategory(videos)
  const categories = Object.keys(groupedVideos)

  return (
    <div className="pb-20">
      {categories.map((category) => (
        <div key={category} className="mb-8">
          <h2 className="text-xl font-bold mb-4 px-4">{category}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 px-4">
            {groupedVideos[category].map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
