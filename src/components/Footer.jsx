import React from 'react'
import { useTranslation } from 'react-i18next'
import BootstrapIcon from './BootstrapIcon'
import './Footer.css'

export default function Footer() {
  const { t } = useTranslation()
  const links = ['home', 'about', 'skills', 'projects']
  const services = t('footer.services_list', { returnObjects: true })

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="footer">
      <div className="footer-divider" />
      <div className="container footer-cta">
        <div className="footer-cta-copy">
          <span className="footer-cta-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <h2>{t('contact.title')}</h2>
        </div>
        <button className="footer-cta-button" onClick={() => scrollTo('contact')}>
          {t('nav.contact')}
          <span aria-hidden="true">↗</span>
        </button>
      </div>

      <div className="container footer-inner">
        <section className="footer-panel footer-brand">
          <div className="footer-logo">
            <span className="logo-dot" />
            <span>Kossivi OUKPANDEYOBI</span>
          </div>
          <p className="footer-tagline">{t('footer.tagline')}</p>
          <div className="footer-socials">
            <a href="https://wa.me/2290150866593" target="_blank" rel="noopener noreferrer" className="footer-social-whatsapp" aria-label="WhatsApp">
              <BootstrapIcon name="whatsapp" size={18} />
            </a>
            <a href="https://www.linkedin.com/in/kossivi-oukpandeyobi-881b57356/" target="_blank" rel="noopener noreferrer" className="footer-social-linkedin" aria-label="LinkedIn">
              <BootstrapIcon name="linkedin" size={18} />
            </a>
            <a href="https://github.com/Kossivi-Rivoldo" target="_blank" rel="noopener noreferrer" className="footer-social-github" aria-label="GitHub">
              <BootstrapIcon name="github" size={18} />
            </a>
          </div>
        </section>

        <nav className="footer-panel footer-col" aria-label={t('footer.nav')}>
          <h4><span>01</span>{t('footer.nav')}</h4>
          <ul>
            {links.map(link => (
              <li key={link}>
                <button onClick={() => scrollTo(link)}>{t(`nav.${link}`)}</button>
              </li>
            ))}
          </ul>
        </nav>

        <section className="footer-panel footer-col" aria-label={t('footer.services')}>
          <h4><span>02</span>{t('footer.services')}</h4>
          <ul>
            {services.map(s => <li key={s}><span>{s}</span></li>)}
          </ul>
        </section>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>{t('footer.copy')}</p>
          <p><span className="footer-made-dot" />Made with ❤️ in Benin 🇧🇯</p>
        </div>
      </div>
    </footer>
  )
}
