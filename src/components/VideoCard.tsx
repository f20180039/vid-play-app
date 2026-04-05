import { Video } from '@/types/video'
import { formatDuration } from '@/utils/formatters'
import { useNavigate } from 'react-router-dom'

interface VideoCardProps {
  video: Video
}

export const VideoCard = ({ video }: VideoCardProps) => {
  const navigate = useNavigate()

  const handleClick = () => {
    navigate(`/watch/${video.id}`)
  }

  return (
    <div
      className="bg-white rounded-lg overflow-hidden shadow-sm cursor-pointer hover:shadow-md transition-shadow"
      onClick={handleClick}
    >
      <div className="relative aspect-video">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs px-2 py-1 rounded">
          {formatDuration(video.duration)}
        </div>
        <div className="absolute top-2 left-2 bg-blue-600 text-white text-xs px-2 py-1 rounded">
          {video.category}
        </div>
      </div>
      <div className="p-3">
        <h3 className="font-semibold text-sm line-clamp-2 mb-1">{video.title}</h3>
        {(video.views || video.uploadedAt) && (
          <p className="text-xs text-gray-600">
            {video.views && <span>{video.views} views</span>}
            {video.views && video.uploadedAt && <span> • </span>}
            {video.uploadedAt && <span>{video.uploadedAt}</span>}
          </p>
        )}
      </div>
    </div>
  )
}
