import React from 'react'
import { useTranslation } from 'react-i18next'
import { MessageCircle } from 'lucide-react'
import { GithubIcon, LinkedInIcon } from './Icons'
import './Footer.css'

export default function Footer() {
  const { t } = useTranslation()
  const links = ['home', 'about', 'skills', 'projects', 'contact']
  const services = t('footer.services_list', { returnObjects: true })

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="footer">
      <div className="footer-divider" />
      <div className="container footer-inner">
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="logo-dot" />
            <span>Kossivi<span className="logo-accent">.</span></span>
          </div>
          <p className="footer-tagline">{t('footer.tagline')}</p>
          <div className="footer-socials">
            <a href="https://wa.me/2290150866593" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <MessageCircle size={18} />
            </a>
            <a href="https://www.linkedin.com/in/kossivi-oukpandeyobi-881b57356/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedInIcon size={18} />
            </a>
            <a href="https://github.com/Kossivi-Rivoldo" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GithubIcon size={18} />
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h4>{t('footer.nav')}</h4>
          <ul>
            {links.map(link => (
              <li key={link}>
                <button onClick={() => scrollTo(link)}>{t(`nav.${link}`)}</button>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>{t('footer.services')}</h4>
          <ul>
            {services.map(s => <li key={s}><span>{s}</span></li>)}
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>{t('footer.copy')}</p>
          <p>Made with ❤️ in Benin 🇧🇯</p>
        </div>
      </div>
    </footer>
  )
}
