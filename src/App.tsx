import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Home } from '@/pages/Home'
import { Watch } from '@/pages/Watch'
import { MiniPlayer } from '@/components/MiniPlayer'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/watch/:id" element={<Watch />} />
      </Routes>
      <MiniPlayer />
    </Router>
  )
}

export default App
