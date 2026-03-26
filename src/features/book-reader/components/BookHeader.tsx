import { ArrowLeft, Menu, Search } from 'lucide-react'

type BookHeaderProps = {
  title: string
}

function BookHeader({ title }: BookHeaderProps) {
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-200">
      <div className="flex items-center gap-4">
        <button className="p-1 rounded-full hover:bg-gray-100 transition-colors">
          <ArrowLeft size={20} className="text-gray-700" />
        </button>
        <span className="text-base font-semibold text-gray-900">{title}</span>
      </div>
      <div className="flex items-center gap-2">
        <button className="p-1 rounded-full hover:bg-gray-100 transition-colors">
          <Search size={20} className="text-gray-700" />
        </button>
        <button className="p-1 rounded-full hover:bg-gray-100 transition-colors">
          <Menu size={20} className="text-gray-700" />
        </button>
      </div>
    </header>
  )
}

export default BookHeader
