import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Membership from './components/Membership'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import FeedbackForm from './components/FeedbackForm'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Preloader from './components/Preloader'
import ScrollProgress from './components/ScrollProgress'

function App() {
  const [loading, setLoading] = useState(true)
  const [darkMode, setDarkMode] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  if (loading) return <Preloader />

  return (
    <Router>
      <div className={`${darkMode ? 'dark bg-dark-900' : 'bg-gray-50'} text-white min-h-screen`}>
        <ScrollProgress />
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        <main>
          <Hero />
          <About />
          <Services />
          <Membership />
          <Gallery />
          <Testimonials />
          <FeedbackForm />
          <Contact />
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
