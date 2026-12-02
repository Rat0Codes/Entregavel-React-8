import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Explorador from './pages/Explorador.jsx'
import Favoritos from './pages/Favoritos.jsx'
import NotFound from './pages/NotFound.jsx'

function App() {
  return <Routes><Route path="/" element={<Layout />}><Route index element={<Home />} /><Route path="explorador" element={<Explorador />} /><Route path="favoritos" element={<Favoritos />} /><Route path="*" element={<NotFound />} /></Route></Routes>
}

export default App
