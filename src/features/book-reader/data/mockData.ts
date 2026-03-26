import type { Comment, Paragraph } from '../types'

export const BOOK_PARAGRAPHS: Paragraph[] = [
  {
    id: 'p1',
    content:
      'The morning mist clung to the valley floor like a forgotten memory, thick and heavy with the scent of damp pine and cold stone.',
  },
  {
    id: 'p2',
    content:
      'Somewhere in the distance, a lone bell tolled—a slow, rhythmic pulse that echoed against the crags of the sleeping mountains.',
  },
  {
    id: 'p3',
    content:
      'Elias moved through the high grass, his footsteps silent. He had spent a lifetime chasing the quiet, believing that if he could only find the place where the world stopped shouting, he might finally hear his own heart.',
  },
  {
    id: 'p4',
    content:
      "'Is anybody there?' he whispered. The words were swallowed instantly by the vastness. But then, it came—not a reply, but a vibration. A ripple began at the center of the tarn, moving outward in perfect, concentric circles.",
  },
  {
    id: 'p5',
    content:
      "'Is anybody there?' he whispered. The words were swallowed instantly by the vastness. But then, it came—not a reply, but a vibration. A ripple began at the center of the tarn, moving outward in perfect, concentric circles.",
  },
  {
    id: 'p6',
    content:
      "'Is anybody there?' he whispered. The words were swallowed instantly by the vastness. But then, it came—not a reply, but a vibration. A ripple began at the center of the tarn, moving outward in perfect, concentric circles.",
  },
]

export const MOCK_COMMENTS: Record<string, Comment[]> = {
  p3: [
    {
      id: 'c1',
      authorName: 'Emma Chen',
      timeAgo: '5h ago',
      content:
        "The way the author describes the search for silence is so relatable. We're all looking for that quiet place.",
      likeCount: 31,
    },
    {
      id: 'c2',
      authorName: 'hyerim Choi',
      timeAgo: '10h ago',
      content:
        "The way the author describes the search for silence is so relatable. We're all looking for that quiet place.",
      likeCount: 31,
    },
  ],
}
