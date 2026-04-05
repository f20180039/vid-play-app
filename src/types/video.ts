export interface Video {
  id: string
  title: string
  thumbnail: string
  videoUrl: string
  duration: number // in seconds
  category: string
  views?: string
  uploadedAt?: string
}

export type VideoCategory = 'Technology' | 'Gaming' | 'Music' | 'Sports' | 'Education' | 'Entertainment'
