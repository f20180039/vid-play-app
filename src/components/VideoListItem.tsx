import { Video } from '@/types/video'
import { formatDuration } from '@/utils/formatters'

interface VideoListItemProps {
  video: Video
  isActive?: boolean
  onClick: () => void
}

export const VideoListItem = ({ video, isActive, onClick }: VideoListItemProps) => {
  return (
    <div
      className={`flex gap-3 p-3 cursor-pointer hover:bg-gray-50 transition-colors ${
        isActive ? 'bg-blue-50' : ''
      }`}
      onClick={onClick}
    >
      <div className="relative w-40 flex-shrink-0">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full aspect-video object-cover rounded"
          loading="lazy"
        />
        <div className="absolute bottom-1 right-1 bg-black bg-opacity-80 text-white text-xs px-1.5 py-0.5 rounded">
          {formatDuration(video.duration)}
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <h3 className={`font-medium text-sm line-clamp-2 mb-1 ${isActive ? 'text-blue-600' : ''}`}>
          {video.title}
        </h3>
        <div className="flex items-center gap-1 text-xs text-gray-600">
          <span className="px-2 py-0.5 bg-gray-100 rounded">{video.category}</span>
          {video.views && <span>• {video.views}</span>}
        </div>
      </div>
    </div>
  )
}
