import React from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { GithubIcon } from './Icons'
import './Projects.css'

// Map project IDs to public image URLs.
// Place the image files in public/images with these names.
const projectImages = {
  wadagni: '/images/wadag.png',
  busola: '/images/busola.png',
  aed: '/images/aed.png',
}

function ProjectPlaceholder({ title }) {
  const colors = {
    wadagni: '108, 99, 255',
    busola: '255, 101, 132',
    aed: '67, 233, 123',
  }
  const color = colors[title] || '108, 99, 255'
  return (
    <div className="project-img-placeholder" style={{ '--c': color }}>
      <span>{title.charAt(0).toUpperCase()}</span>
      <small></small>
    </div>
  )
}

export default function Projects() {
  const { t } = useTranslation()
  const projects = t('projects.items', { returnObjects: true })

  return (
    <section id="projects">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="section-header"
        >
          <p className="section-label">{t('projects.title')}</p>
          <h2 className="section-heading">{t('projects.heading')}</h2>
          <p className="section-sub">{t('projects.sub')}</p>
        </motion.div>

        <div className="projects-list">
          {projects.map((project, i) => (
            <motion.article
              key={project.id}
              className={`project-card${i % 2 === 1 ? ' project-card-reverse' : ''}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10, scale: 1.01 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1, type: 'spring', stiffness: 120 }}
            >
              <div className="project-image">
                {projectImages[project.id]
                  ? <img src={projectImages[project.id]} alt={project.title} loading="lazy" />
                  : <ProjectPlaceholder title={project.id} />
                }
                <div className="project-image-overlay" />
              </div>

              <div className="project-info">
                <span className="project-num">0{i + 1}</span>
                <h3>{project.title}</h3>
                <p>{project.desc}</p>

                <div className="project-tech">
                  {project.tech.map(t => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>

                <div className="project-links">
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                      <ExternalLink size={15} />
                      {t('projects.view')}
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                      <GithubIcon size={15} />
                      {t('projects.code')}
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}