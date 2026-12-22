import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import BootstrapIcon from './BootstrapIcon'
import './Contact.css'

export default function Contact() {
  const { t } = useTranslation()
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle')

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    setTimeout(() => setStatus('sent'), 1500)
  }

  const contactInfo = [
    { icon: 'envelope-fill', tone: 'email', label: t('contact.info_email'), value: 'kossivirivoldo@gmail.com', href: 'mailto:kossivirivoldo@gmail.com', sub: t('contact.info_response') },
    { icon: 'telephone-fill', tone: 'phone', label: t('contact.info_phone'), value: '+229 01 50 86 65 93', href: 'tel:+22901508665 93', sub: t('contact.info_hours') },
    { icon: 'geo-alt-fill', tone: 'location', label: t('contact.info_location'), value: t('contact.info_location_val'), href: null, sub: t('contact.info_available') },
  ]

  return (
    <section id="contact" className="contact-section">
      <div className="contact-bg-orb" />
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="section-header"
        >
          <p className="section-label">{t('contact.title')}</p>
          <h2 className="section-heading">{t('contact.heading')}</h2>
          <p className="section-sub">{t('contact.sub')}</p>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            className="contact-form-wrap"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {status === 'sent' ? (
              <div className="form-success">
                <BootstrapIcon name="check-circle-fill" size={48} />
                <h3>{t('contact.sent')}</h3>
                <p>I'll get back to you within 24 hours.</p>
                <button className="btn btn-outline" onClick={() => setStatus('idle')}>← Send another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="name">{t('contact.name')} *</label>
                    <input id="name" name="name" type="text" placeholder={t('contact.placeholder_name')} required value={form.name} onChange={handleChange} />
                  </div>
                  <div className="form-field">
                    <label htmlFor="email">{t('contact.email')} *</label>
                    <input id="email" name="email" type="email" placeholder={t('contact.placeholder_email')} required value={form.email} onChange={handleChange} />
                  </div>
                </div>
                <div className="form-field">
                  <label htmlFor="subject">{t('contact.subject')} *</label>
                  <input id="subject" name="subject" type="text" placeholder={t('contact.placeholder_subject')} required value={form.subject} onChange={handleChange} />
                </div>
                <div className="form-field">
                  <label htmlFor="message">{t('contact.message')} *</label>
                  <textarea id="message" name="message" rows="6" placeholder={t('contact.placeholder_message')} required value={form.message} onChange={handleChange} />
                </div>
                <motion.button type="submit" className="btn btn-primary" disabled={status === 'sending'} whileHover={{ y: -2, scale: 1.01 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.2 }}>
                  <BootstrapIcon name="send-fill" size={15} />
                  {status === 'sending' ? t('contact.sending') : t('contact.send')}
                </motion.button>
              </form>
            )}
          </motion.div>

          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="contact-info-cards">
              {contactInfo.map((info, i) => (
                <motion.div
                  key={i}
                  className="contact-info-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -4 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, type: 'spring', stiffness: 140, damping: 18 }}
                >
                  <div className={`info-icon info-icon-${info.tone}`}>
                    <BootstrapIcon name={info.icon} size={18} />
                  </div>
                  <div>
                    <p className="info-label">{info.label}</p>
                    {info.href
                      ? <a href={info.href} className="info-value">{info.value}</a>
                      : <span className="info-value">{info.value}</span>
                    }
                    <p className="info-sub">{info.sub}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="contact-socials">
              <p className="social-label">{t('contact.follow')}</p>
              <div className="social-links">
                <a href="https://wa.me/2290150866593" target="_blank" rel="noopener noreferrer" className="social-btn social-btn-whatsapp" aria-label="WhatsApp">
                  <BootstrapIcon name="whatsapp" />
                </a>
                <a href="https://www.linkedin.com/in/kossivi-oukpandeyobi-881b57356/" target="_blank" rel="noopener noreferrer" className="social-btn social-btn-linkedin" aria-label="LinkedIn">
                  <BootstrapIcon name="linkedin" />
                </a>
                <a href="https://github.com/Kossivi-Rivoldo" target="_blank" rel="noopener noreferrer" className="social-btn social-btn-github" aria-label="GitHub">
                  <BootstrapIcon name="github" />
                </a>
                <a href="https://www.facebook.com/kossivi.rivoldo.oukpandeyobi.2025" target="_blank" rel="noopener noreferrer" className="social-btn social-btn-facebook" aria-label="Facebook">
                  <BootstrapIcon name="facebook" />
                </a>
              </div>
            </div>

            <div className="available-badge">
              <span className="available-dot" />
              <span>{t('contact.available_badge')}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
