import { useRef, useState } from 'react'
import AudioPlayer from '@/features/book-reader/components/AudioPlayer'
import BookHeader from '@/features/book-reader/components/BookHeader'
import CommentPanel from '@/features/book-reader/components/CommentPanel'
import { BOOK_PARAGRAPHS, MOCK_COMMENTS } from '@/features/book-reader/data/mockData'
import type { Comment, Paragraph } from '@/features/book-reader/types'

const LEFT_PARAGRAPHS = BOOK_PARAGRAPHS.slice(0, 3)
const RIGHT_PARAGRAPHS = BOOK_PARAGRAPHS.slice(3)

type ParagraphBlockProps = {
  paragraph: Paragraph
  isSelected: boolean
  onClick: () => void
  onRef: (el: HTMLParagraphElement | null) => void
}

function ParagraphBlock({ paragraph, isSelected, onClick, onRef }: ParagraphBlockProps) {
  return (
    <p
      ref={onRef}
      onClick={onClick}
      className={`mb-6 leading-relaxed text-gray-800 cursor-pointer rounded px-2 py-1 -mx-2 transition-colors select-none ${
        isSelected ? 'bg-blue-100' : 'hover:bg-gray-100'
      }`}
    >
      {paragraph.content}
    </p>
  )
}

type PanelSide = 'left' | 'right'

function BookReaderPage() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [panelTop, setPanelTop] = useState(0)
  const [panelSide, setPanelSide] = useState<PanelSide>('right')
  const [commentsMap, setCommentsMap] = useState<Record<string, Comment[]>>(MOCK_COMMENTS)
  const paragraphRefs = useRef<Map<string, HTMLParagraphElement>>(new Map())

  const selectedParagraph = BOOK_PARAGRAPHS.find((p) => p.id === selectedId) ?? null
  const comments = selectedId ? (commentsMap[selectedId] ?? []) : []

  function handleAddComment(content: string) {
    if (!selectedId) return
    const newComment: Comment = {
      id: `c${Date.now()}`,
      authorName: 'Me',
      timeAgo: '방금',
      content,
      likeCount: 0,
    }
    setCommentsMap((prev) => ({
      ...prev,
      [selectedId]: [...(prev[selectedId] ?? []), newComment],
    }))
  }

  function handleParagraphClick(id: string, side: PanelSide) {
    if (selectedId === id) {
      setSelectedId(null)
      return
    }
    const el = paragraphRefs.current.get(id)
    if (el) {
      const rect = el.getBoundingClientRect()
      setPanelTop(rect.top)
    }
    setPanelSide(side)
    setSelectedId(id)
  }

  function getParagraphRef(id: string) {
    return (el: HTMLParagraphElement | null) => {
      if (el) paragraphRefs.current.set(id, el)
      else paragraphRefs.current.delete(id)
    }
  }

  return (
    <div className="flex flex-col h-screen bg-stone-50">
      <BookHeader title="The Silent Echo" />

      <main className="flex-1 overflow-auto relative">
        <div className="grid grid-cols-2 gap-16 px-12 py-8 max-w-screen-xl mx-auto">
          <div>
            {LEFT_PARAGRAPHS.map((paragraph) => (
              <ParagraphBlock
                key={paragraph.id}
                paragraph={paragraph}
                isSelected={selectedId === paragraph.id}
                onClick={() => handleParagraphClick(paragraph.id, 'right')}
                onRef={getParagraphRef(paragraph.id)}
              />
            ))}
          </div>
          <div>
            {RIGHT_PARAGRAPHS.map((paragraph) => (
              <ParagraphBlock
                key={paragraph.id}
                paragraph={paragraph}
                isSelected={selectedId === paragraph.id}
                onClick={() => handleParagraphClick(paragraph.id, 'left')}
                onRef={getParagraphRef(paragraph.id)}
              />
            ))}
          </div>
        </div>

        {selectedParagraph && (
          <div
            className="fixed z-10 w-[42vw]"
            style={{
              top: Math.max(panelTop, 72),
              ...(panelSide === 'right' ? { right: 32 } : { left: 32 }),
            }}
          >
            <CommentPanel
              selectedText={selectedParagraph.content}
              comments={comments}
              onAddComment={handleAddComment}
            />
          </div>
        )}
      </main>

      <AudioPlayer title="Weightless" artist="Marconi Union" progress={45} />
    </div>
  )
}

export default BookReaderPage
