import React from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import FrameworkIcon from './FrameworkIcon'
import './Hero.css'

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } }
}
const item = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
}
const titleContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } }
}
const titleWord = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }
}

export default function Hero() {
  const { t } = useTranslation()
  const titleWords = t('hero.title').split(' ')

  const stats = [
    { value: '9+', label: t('hero.stat_projects') },
    { value: '3', label: t('hero.stat_years') },
    { value: '✓', label: t('hero.stat_available') },
  ]

  return (
    <section id="home" className="hero">
      <div className="hero-bg">
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
      </div>

      <div className="container hero-inner">
        <motion.div
          className="hero-content"
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={item} className="hero-badge">
            <span className="hero-greeting-text">{t('hero.greeting')}</span>
            <motion.span
              className="hero-greeting-name"
              initial={{ opacity: 0, y: 14, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              Kossivi OUKPANDEYOBI
            </motion.span>
          </motion.div>

          <motion.h1 variants={titleContainer} className="hero-title">
            {titleWords.map((word, index) => (
              <motion.span key={`${word}-${index}`} variants={titleWord} className="hero-title-word">
                {word}{index < titleWords.length - 1 ? '\u00A0' : ''}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p variants={item} className="hero-subtitle">
            {t('hero.subtitle')}
          </motion.p>

          <motion.div variants={item} className="hero-actions">
            <motion.a href="#projects" className="btn btn-primary" whileHover={{ y: -2, scale: 1.01 }} transition={{ duration: 0.2 }}>
              {t('hero.cta_projects')}
            </motion.a>
            <motion.a href="#contact" className="btn btn-outline" whileHover={{ y: -2, scale: 1.01 }} transition={{ duration: 0.2 }}>
              {t('hero.cta_contact')}
            </motion.a>
          </motion.div>

          <motion.div variants={item} className="hero-stats">
            {stats.map((s, i) => (
              <div key={i} className="stat">
                <span className="stat-value">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div className="avatar-wrap" whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 140, damping: 16 }}>
            <div className="avatar-ring" />
            <div className="avatar-ring avatar-ring-2" />
            <div className="avatar-placeholder">
              <img src="/images/profile.png" alt="Portrait de Kossivi OUKPANDEYOBI" />
            </div>
            <div className="avatar-badge avatar-badge-1">
              <span className="framework-icon-wrap framework-icon-wrap-react">
                <FrameworkIcon name="react" />
              </span>
              <span>React</span>
            </div>
            <div className="avatar-badge avatar-badge-2">
              <span className="framework-icon-wrap framework-icon-wrap-laravel">
                <FrameworkIcon name="laravel" />
              </span>
              <span>Laravel</span>
            </div>
            <div className="avatar-badge avatar-badge-3">
              <span className="framework-icon-wrap framework-icon-wrap-django">
                <FrameworkIcon name="django" />
              </span>
              <span>Django</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <ArrowDown size={16} />
      </motion.a>
    </section>
  )
}
