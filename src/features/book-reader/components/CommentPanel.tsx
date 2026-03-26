import { Bookmark, Send } from 'lucide-react'
import { useState } from 'react'
import type { Comment } from '../types'
import CommentItem from './CommentItem'

type CommentPanelProps = {
  selectedText: string
  comments: Comment[]
  onAddComment: (content: string) => void
}

function CommentPanel({ selectedText, comments, onAddComment }: CommentPanelProps) {
  const [inputValue, setInputValue] = useState('')

  function handleSubmit() {
    const trimmed = inputValue.trim()
    if (!trimmed) return
    onAddComment(trimmed)
    setInputValue('')
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') handleSubmit()
  }

  return (
    <div className="flex flex-col w-[420px] bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100">
        <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">{selectedText}</p>
      </div>

      <div className="overflow-y-auto px-5 max-h-72">
        {comments.length > 0 ? (
          comments.map((comment) => <CommentItem key={comment.id} comment={comment} />)
        ) : (
          <p className="py-8 text-sm text-center text-gray-400">첫 번째 생각을 남겨보세요.</p>
        )}
      </div>

      <div className="px-5 py-3 border-t border-gray-100 flex items-center gap-3">
        <input
          type="text"
          placeholder="Add a thought..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 text-sm text-gray-700 placeholder-gray-400 outline-none bg-transparent"
        />
        <button
          onClick={handleSubmit}
          className="text-gray-400 hover:text-blue-500 transition-colors disabled:opacity-30"
          disabled={!inputValue.trim()}
        >
          <Send size={16} />
        </button>
        <button className="text-gray-400 hover:text-blue-500 transition-colors">
          <Bookmark size={16} />
        </button>
      </div>
    </div>
  )
}

export default CommentPanel
