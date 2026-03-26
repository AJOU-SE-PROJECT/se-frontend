import { List, MoreVertical, Play, SkipBack, SkipForward, Volume2 } from 'lucide-react'

type AudioPlayerProps = {
  title: string
  artist: string
  progress: number
}

function ProgressBar({ progress }: { progress: number }) {
  return (
    <div className="relative w-full h-0.5 bg-gray-200 cursor-pointer">
      <div className="absolute h-full bg-red-600 left-0 top-0" style={{ width: `${progress}%` }} />
      <div
        className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-red-600"
        style={{ left: `calc(${progress}% - 7px)` }}
      />
    </div>
  )
}

function AudioPlayer({ title, artist, progress }: AudioPlayerProps) {
  return (
    <div className="bg-white border-t border-gray-200 flex-shrink-0">
      <ProgressBar progress={progress} />
      <div className="flex items-center justify-between px-6 py-3">
        <div className="flex items-center gap-3 w-52">
          <div className="w-11 h-11 rounded-xl bg-gray-900 flex items-center justify-center flex-shrink-0">
            <span className="text-white text-sm font-bold">C</span>
          </div>
          <div className="min-w-0">
            <p className="text-gray-900 text-sm font-semibold truncate">{title}</p>
            <p className="text-gray-500 text-xs truncate">{artist}</p>
          </div>
        </div>

        <div className="flex items-center gap-7">
          <button className="text-gray-500 hover:text-gray-900 transition-colors">
            <SkipBack size={18} />
          </button>
          <button className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors">
            <Play size={16} className="text-white ml-0.5" fill="currentColor" />
          </button>
          <button className="text-gray-500 hover:text-gray-900 transition-colors">
            <SkipForward size={18} />
          </button>
        </div>

        <div className="flex items-center gap-4 w-52 justify-end">
          <button className="text-gray-500 hover:text-gray-900 transition-colors">
            <Volume2 size={18} />
          </button>
          <div className="w-11 h-6 bg-gray-800 rounded-full flex items-center px-1 cursor-pointer">
            <div className="w-4 h-4 bg-white rounded-full translate-x-5" />
          </div>
          <button className="text-gray-500 hover:text-gray-900 transition-colors">
            <List size={18} />
          </button>
          <button className="text-gray-500 hover:text-gray-900 transition-colors">
            <MoreVertical size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default AudioPlayer
