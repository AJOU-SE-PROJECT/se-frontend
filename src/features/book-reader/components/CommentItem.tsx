import { Heart } from 'lucide-react'
import type { Comment } from '../types'

type CommentItemProps = {
  comment: Comment
}

function CommentItem({ comment }: CommentItemProps) {
  const initial = comment.authorName[0].toUpperCase()

  return (
    <div className="py-4 border-b border-gray-100 last:border-0">
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0 text-xs font-medium text-gray-600">
          {initial}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-semibold text-gray-900">{comment.authorName}</span>
            <span className="text-xs text-gray-400">{comment.timeAgo}</span>
          </div>
          <p className="text-sm text-gray-700 leading-relaxed">{comment.content}</p>
          <div className="flex items-center gap-4 mt-2">
            <button className="flex items-center gap-1 text-gray-400 hover:text-rose-500 transition-colors">
              <Heart size={14} />
              <span className="text-xs">{comment.likeCount}</span>
            </button>
            <button className="text-xs text-gray-400 hover:text-gray-700 transition-colors">
              Reply
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CommentItem
