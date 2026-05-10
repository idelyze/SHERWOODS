import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import MenuPage from './pages/MenuPage'
import EventsPage from './pages/EventsPage'
import GalleryPage from './pages/GalleryPage'
import ContactPage from './pages/ContactPage'

const PAGES = {
  Home: HomePage,
  Menu: MenuPage,
  Events: EventsPage,
  Gallery: GalleryPage,
  Contact: ContactPage,
}

export default function App() {
  const [page, setPage] = useState('Home')

  const navigate = (p) => {
    setPage(p)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const PageComponent = PAGES[page]

  return (
    <div style={{ minHeight: '100vh', background: '#060906' }}>
      <Navbar page={page} setPage={navigate} />
      <main>
        <PageComponent setPage={navigate} />
      </main>
      <Footer setPage={navigate} />
    </div>
  )
}
