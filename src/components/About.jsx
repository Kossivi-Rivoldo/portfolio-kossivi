import React from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Download, MessageSquare } from 'lucide-react'
import cvUrl from '../../CV_Portfolio_Kossivi_Oukpandeyobi.pdf'
import './About.css'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }
  })
}

export default function About() {
  const { t } = useTranslation()
  const expertises = t('about.exp', { returnObjects: true })

  return (
    <section id="about">
      <div className="container about-grid">
        <motion.div
          className="about-visual"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="about-img-wrap">
            <img src="/images/profil.png" alt="Portrait de Kossivi OUKPANDEYOBI" loading="lazy" />
            {/* <div className="about-img-placeholder">
              <svg viewBox="0 0 300 380" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
                <rect width="300" height="380" rx="20" fill="var(--surface)"/>
                <circle cx="150" cy="130" r="70" fill="rgba(108,99,255,0.25)" stroke="rgba(108,99,255,0.4)" strokeWidth="2"/>
                <ellipse cx="150" cy="310" rx="100" ry="60" fill="rgba(108,99,255,0.2)" stroke="rgba(108,99,255,0.3)" strokeWidth="2"/>
                <text x="150" y="138" textAnchor="middle" fill="rgba(108,99,255,0.7)" fontSize="28" fontFamily="Syne, sans-serif" fontWeight="800">KO</text>
                <text x="150" y="315" textAnchor="middle" fill="rgba(108,99,255,0.5)" fontSize="13" fontFamily="DM Sans, sans-serif">📸 Add your photo here</text>
              </svg>
            </div> */}
            <div className="about-card">
              <span className="about-card-value">3</span>
              <span className="about-card-label">{t('hero.stat_years')}</span>
            </div>
            <div className="about-card about-card-2">
              <span className="about-card-value">9+</span>
              <span className="about-card-label">{t('hero.stat_projects')}</span>
            </div>
          </div>
        </motion.div>

        <div className="about-content">
          <motion.div custom={0} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <p className="section-label">{t('about.title')}</p>
          </motion.div>

          <motion.h2 custom={1} variants={fadeUp} className="section-heading" initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {t('about.heading')}
          </motion.h2>

          <motion.p custom={2} variants={fadeUp} className="about-text" initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {t('about.p1')}
          </motion.p>

          <motion.p custom={3} variants={fadeUp} className="about-text" initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {t('about.p2')}
          </motion.p>

          <motion.div custom={4} variants={fadeUp} className="about-expertise" initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <p className="expertise-label">{t('about.expertise')}</p>
            <div className="bars">
              {expertises.map((exp, i) => (
                <div key={i} className="bar-item">
                  <div className="bar-header">
                    <span>{exp.label}</span>
                    <span className="bar-pct">{exp.value}%</span>
                  </div>
                  <div className="bar-track">
                    <motion.div
                      className="bar-fill"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${exp.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: i * 0.1, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div custom={5} variants={fadeUp} className="about-actions" initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <a href="#contact" className="btn btn-primary">
              <MessageSquare size={16} />
              {t('about.cta')}
            </a>
            <a href={cvUrl} download="CV_Portfolio_Kossivi_Oukpandeyobi.pdf" className="btn btn-outline">
              <Download size={16} />
              {t('about.download_cv')}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
