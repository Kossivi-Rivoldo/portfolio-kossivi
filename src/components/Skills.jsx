import React from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import './Skills.css'

const skillGroups = [
  {
    key: 'frontend',
    icon: '🎨',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'WordPress', 'TypeScript', 'Tailwind CSS' ]
  },
  {
    key: 'backend',
    icon: '⚙️',
    skills: ['Python', 'Django', 'Laravel', 'MongoDB', 'PostgreSQL', 'REST APIs']
  },
  {
    key: 'tools',
    icon: '🛠',
    skills: ['Git', 'GitHub', 'Docker', 'AWS', 'Vite', 'Linux']
  }
]

export default function Skills() {
  const { t } = useTranslation()

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">{t('skills.title')}</p>
          <h2 className="section-heading">{t('skills.heading')}</h2>
          <p className="section-sub">{t('skills.sub')}</p>
        </motion.div>

        <div className="skills-grid">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.key}
              className="skill-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6, scale: 1.01 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: gi * 0.15, type: 'spring', stiffness: 110 }}
            >
              <div className="skill-card-head">
                <span className="skill-icon">{group.icon}</span>
                <div>
                  <h3>{t(`skills.${group.key}`)}</h3>
                  <p>{t(`skills.${group.key}_desc`)}</p>
                </div>
              </div>
              <div className="skill-tags">
                {group.skills.map((s, si) => (
                  <motion.span
                    key={s}
                    className={`tag${group.key === 'frontend' && s === 'Tailwind CSS' ? ' tag-wide' : ''}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: gi * 0.1 + si * 0.04 }}
                  >
                    {s}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
