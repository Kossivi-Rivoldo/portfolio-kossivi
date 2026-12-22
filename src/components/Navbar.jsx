import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import './Navbar.css'

const links = ['home', 'about', 'skills', 'projects', 'contact']

export default function Navbar() {
  const { t, i18n } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = links
      .map(id => document.getElementById(id))
      .filter(Boolean)
    const observer = new IntersectionObserver(entries => {
      const visible = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

      if (visible) setActive(visible.target.id)
    }, { rootMargin: '-80px 0px -120px 0px', threshold: 0 })

    sections.forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setActive(id)
    setOpen(false)
  }

  const toggleLang = () => {
    i18n.changeLanguage(i18n.language === 'en' ? 'fr' : 'en')
  }

  return (
    <motion.nav
      className={`navbar${scrolled ? ' scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="nav-inner container">
        <button className="nav-logo" onClick={() => scrollTo('home')} type="button">
          <span className="logo-dot" />
          <span>Kossivi OUKPANDEYOBI</span>
        </button>

        <ul className="nav-links">
          {links.map(link => (
            <li key={link}>
              <button
                className={`nav-link${active === link ? ' active' : ''}`}
                onClick={() => scrollTo(link)}
              >
                {t(`nav.${link}`)}
              </button>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button className="lang-toggle" onClick={toggleLang} aria-label="Toggle language">
            {i18n.language === 'en' ? '🇫🇷 FR' : '🇬🇧 EN'}
          </button>
          <button className="btn btn-primary nav-cta" onClick={() => scrollTo('contact')}>
            {t('nav.cta')}
          </button>
          <button
            className="menu-btn"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ul>
              {links.map(link => (
                <li key={link}>
                  <button onClick={() => scrollTo(link)}>{t(`nav.${link}`)}</button>
                </li>
              ))}
              <li>
                <button onClick={toggleLang}>
                  {i18n.language === 'en' ? '🇫🇷 Français' : '🇬🇧 English'}
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
