import { useState, useMemo } from 'react'
import { Video } from '@/types/video'
import { CategoryFilter } from '@/components/CategoryFilter'
import { VideoListItem } from '@/components/VideoListItem'

interface VideoListProps {
  videos: Video[]
  currentVideoId: string | null
  onVideoSelect: (video: Video) => void
}

export const VideoList = ({ videos, currentVideoId, onVideoSelect }: VideoListProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const categories = useMemo(() => {
    return Array.from(new Set(videos.map((v) => v.category)))
  }, [videos])

  const filteredVideos = useMemo(() => {
    if (!selectedCategory) return videos
    return videos.filter((v) => v.category === selectedCategory)
  }, [videos, selectedCategory])

  return (
    <div>
      <div className="sticky top-0 bg-white z-10 border-b">
        <h2 className="text-lg font-bold px-4 pt-2 pb-1">Up Next</h2>
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
      </div>
      <div className="divide-y">
        {filteredVideos.map((video) => (
          <VideoListItem
            key={video.id}
            video={video}
            isActive={video.id === currentVideoId}
            onClick={() => onVideoSelect(video)}
          />
        ))}
      </div>
    </div>
  )
}
