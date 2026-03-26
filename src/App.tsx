import { BrowserRouter, Route, Routes } from 'react-router-dom'
import BookReaderPage from '@/pages/BookReaderPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<BookReaderPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
