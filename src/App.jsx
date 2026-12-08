
import { useEffect, useState } from 'react'
import './App.css'
import Navbar from './components/navbar'
import Hero from './components/hero'
import StatsRibbon from './components/StatsRibbon'
import About from './components/about'
import Services from './components/services'
import Solutions from './components/solution'
import Technologies from './components/technologies'
import CTA from './components/cta'
import Footer from './components/Footer'
import PrivacyBanner from './components/PrivacyBanner'
import CareersPage from './components/CareersPage'
import HRManagement from './components/HRManagement'
import WorkforceManagement from './components/WorkforceManagement'

const getCurrentPath = () => {
  if (typeof window === 'undefined') {
    return '/'
  }

  const normalizedPath = window.location.pathname.replace(/\/+$/, '')
  return normalizedPath || '/'
}

// Scroll to section while accounting for the fixed Navbar
const scrollToSection = (hash, behavior = 'smooth') => {
  if (!hash || hash === '#') return

  if (hash === '#hero' || hash === '#top') {
    window.scrollTo({
      top: 0,
      behavior,
    })
    return
  }

  const id = decodeURIComponent(hash.slice(1))
  const targetElement = document.getElementById(id)

  if (!targetElement) return

  const navbar = document.querySelector('header.fixed')
  const navbarContent = navbar?.firstElementChild

  // Base Navbar height, excluding an expanded mobile dropdown
  const navbarHeight = navbarContent
    ? navbarContent.getBoundingClientRect().height + 12
    : 80

  const targetPosition =
    targetElement.getBoundingClientRect().top +
    window.scrollY -
    navbarHeight

  window.scrollTo({
    top: Math.max(0, targetPosition),
    behavior,
  })
}

function App() {
  const [currentPath, setCurrentPath] = useState(getCurrentPath)

  // Handle browser back and forward navigation
  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(getCurrentPath())

      if (window.location.hash) {
        requestAnimationFrame(() => {
          scrollToSection(window.location.hash)
        })
      }
    }

    window.addEventListener('popstate', handleLocationChange)

    return () => {
      window.removeEventListener('popstate', handleLocationChange)
    }
  }, [])

  // Handle all internal section navigation clicks
  useEffect(() => {
    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a[href*="#"]')

      if (!anchor) return

      const href = anchor.getAttribute('href')

      if (!href) return

      const hashIndex = href.indexOf('#')

      if (hashIndex === -1) return

      const hash = href.slice(hashIndex)

      if (!hash || hash === '#') return

      const path = href.slice(0, hashIndex)
      const current =
        window.location.pathname.replace(/\/+$/, '') || '/'

      const isSamePage =
        !path ||
        path === current ||
        (path === '/' && current === '/')

      if (!isSamePage) return

      const id = decodeURIComponent(hash.slice(1))

      if (
        hash !== '#hero' &&
        hash !== '#top' &&
        !document.getElementById(id)
      ) {
        return
      }

      e.preventDefault()

      // Update URL without reloading the page
      const newUrl =
        hash === '#hero' || hash === '#top'
          ? '/'
          : hash

      window.history.pushState(null, '', newUrl)

      // Wait for the browser to finish the current click/layout update
      requestAnimationFrame(() => {
        scrollToSection(hash)
      })
    }

    document.addEventListener('click', handleAnchorClick)

    return () => {
      document.removeEventListener('click', handleAnchorClick)
    }
  }, [])

  // Handle direct URLs containing section hashes
  useEffect(() => {
    if (!window.location.hash) return

    const hash = window.location.hash

    const timeout = setTimeout(() => {
      scrollToSection(hash, 'smooth')
    }, 200)

    return () => clearTimeout(timeout)
  }, [currentPath])

  const isCareersPage = currentPath === '/careers'
  const isHRPage = currentPath === '/solutions/hr-management'
  const isWorkforcePage = currentPath === '/solutions/workforce-management'

  return (
    <div className="relative overflow-x-hidden bg-white min-h-screen text-slate-800">
      <PrivacyBanner />
      <Navbar currentPath={currentPath} />

      {isCareersPage ? (
        <CareersPage />
      ) : isHRPage ? (
        <HRManagement />
      ) : isWorkforcePage ? (
        <WorkforceManagement />
      ) : (
        <main>
          <Hero />
          <StatsRibbon />
          <About />
          <Services />
          <Solutions />
          <Technologies />
          <CTA />
        </main>
      )}

      <Footer />
    </div>
  )
}

export default App
