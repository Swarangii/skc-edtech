import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import About from './pages/About'
import ScrollyTellingSection from './pages/ScrollyTelling'

function App() {

  return (
    <>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/aim" element={<ScrollyTellingSection />} />
    </Routes>
    </>
  )
}

export default App
