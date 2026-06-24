import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import './Navbar.css'

export default function Navbar() {
  const { t, i18n } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  const links = ['home', 'about', 'skills', 'projects', 'contact']

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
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
        <div className="nav-logo" onClick={() => scrollTo('home')}>
          <span className="logo-dot" />
          <span>Kossivi<span className="logo-accent">.</span></span>
        </div>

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
          <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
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
