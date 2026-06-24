import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  en: {
    translation: {
      nav: {
        home: 'Home',
        about: 'About',
        skills: 'Skills',
        projects: 'Projects',
        contact: 'Contact',
        cta: "Let's work together"
      },
      hero: {
        greeting: "Hi, I'm",
        title: 'Full-Stack Web Developer',
        subtitle: "I build fast, elegant, and scalable digital experiences — from pixel-perfect interfaces to robust backends.",
        cta_projects: 'View my projects',
        cta_contact: 'Get in touch',
        stat_projects: 'Projects delivered',
        stat_years: 'Years of experience',
        stat_available: 'Available for work'
      },
      about: {
        title: 'About Me',
        heading: 'Crafting code that makes a difference',
        p1: "I'm a full-stack web developer based in Parakou, Benin, with 5+ years of experience building digital products for NGOs, associations, and businesses. I care deeply about clean code, performance, and user experience.",
        p2: "Beyond writing code, I understand the business side — I ask the right questions, propose innovative solutions, and deliver projects that create real value for their audiences.",
        cta: "Let's discuss your project",
        download_cv: 'Download CV',
        expertise: 'Core Expertise',
        exp: [
          { label: 'Frontend Development', value: 95 },
          { label: 'UI/UX Design', value: 85 },
          { label: 'JavaScript & Frameworks', value: 92 },
          { label: 'Performance & SEO', value: 88 },
        ]
      },
      skills: {
        title: 'Skills',
        heading: 'Technologies I work with',
        sub: 'A solid toolkit of modern technologies to tackle any challenge.',
        frontend: 'Frontend',
        frontend_desc: 'Modern, responsive, and accessible interfaces.',
        backend: 'Backend',
        backend_desc: 'Robust APIs and optimized server architecture.',
        tools: 'Tools & DevOps',
        tools_desc: 'Efficient workflows and deployment pipelines.'
      },
      projects: {
        title: 'Projects',
        heading: 'Selected work',
        sub: 'Each project reflects my commitment to quality, creativity, and technical rigor.',
        view: 'Live site',
        code: 'Source code',
        items: [
          {
            id: 'wadagni',
            title: 'Jeunesse WADAGNI NATIONAL',
            desc: "A modern, interactive platform for Benin's WADAGNI youth movement — showcasing the organization's vision, pillars, and actions to engage and mobilize the younger generation.",
            tech: ['Laravel', 'Tailwind CSS', 'JavaScript'],
            link: 'https://plateformejw.bj',
            github: null
          },
          {
            id: 'busola',
            title: 'ONG BUSOLA',
            desc: "Official website for BUSOLA NGO — serving as the primary communication channel for the organization's social and humanitarian initiatives.",
            tech: ['Django', 'Python', 'CSS'],
            link: 'https://busolaong.com/',
            github: null
          },
          {
            id: 'aed',
            title: 'ONG AED',
            desc: 'Institutional platform for AED NGO — presenting their missions, actions, and projects to strengthen visibility and credibility with the public and partners.',
            tech: ['WordPress', 'PHP', 'CSS'],
            link: 'https://ongaed.com/',
            github: null
          }
        ]
      },
      contact: {
        title: 'Contact',
        heading: "Let's build something together",
        sub: "Got a project in mind? I'd love to hear about it. Reach out and let's make it happen.",
        name: 'Full name',
        email: 'Email address',
        placeholder_name: 'Your full name',
        placeholder_email: 'you@example.com',
        placeholder_subject: 'Subject of your message',
        placeholder_message: 'Write your message here...',
        subject: 'Subject',
        message: 'Your message',
        send: 'Send message',
        sending: 'Sending...',
        sent: 'Message sent!',
        info_email: 'Email',
        info_phone: 'Phone',
        info_location: 'Location',
        info_response: 'Response within 24h',
        info_hours: 'Mon - Fri, 9am - 6pm',
        info_location_val: 'Parakou, Benin',
        info_available: 'Open to international projects',
        follow: 'Find me on',
        available_badge: 'Available for new projects'
      },
      footer: {
        copy: '© 2026 Kossivi OUKPANDEYOBI. All rights reserved.',
        tagline: 'Building digital experiences that convert.',
        nav: 'Navigation',
        services: 'Services',
        services_list: ['Web Development', 'Mobile Applications', 'Tech Consulting', 'Maintenance', 'Training']
      }
    }
  },
  fr: {
    translation: {
      nav: {
        home: 'Accueil',
        about: 'À Propos',
        skills: 'Compétences',
        projects: 'Projets',
        contact: 'Contact',
        cta: 'Travaillons ensemble'
      },
      hero: {
        greeting: 'Bonjour, je suis',
        title: 'Développeur Web Full-Stack',
        subtitle: "Je crée des expériences digitales modernes, rapides et élégantes — des interfaces soignées aux backends robustes.",
        cta_projects: 'Voir mes projets',
        cta_contact: 'Me contacter',
        stat_projects: 'Projets réalisés',
        stat_years: "Années d'expérience",
        stat_available: 'Disponible'
      },
      about: {
        title: 'À Propos',
        heading: 'Du code qui fait la différence',
        p1: "Développeur web full-stack basé à Parakou, Bénin, avec plus de 5 ans d'expérience dans la création de produits digitaux pour des ONG, associations et entreprises. La qualité du code, la performance et l'expérience utilisateur sont au cœur de mon travail.",
        p2: "Au-delà du code, je comprends les enjeux métiers — je pose les bonnes questions, propose des solutions innovantes et livre des projets qui créent de la vraie valeur pour leurs utilisateurs.",
        cta: 'Discutons de votre projet',
        download_cv: 'Télécharger le CV',
        expertise: 'Expertises principales',
        exp: [
          { label: 'Développement Frontend', value: 95 },
          { label: 'Design UI/UX', value: 85 },
          { label: 'JavaScript & Frameworks', value: 92 },
          { label: 'Performance & SEO', value: 88 },
        ]
      },
      skills: {
        title: 'Compétences',
        heading: 'Technologies maîtrisées',
        sub: 'Un arsenal solide de technologies modernes pour répondre à tous vos besoins.',
        frontend: 'Frontend',
        frontend_desc: 'Interfaces modernes, responsives et accessibles.',
        backend: 'Backend',
        backend_desc: 'APIs robustes et architecture serveur optimisée.',
        tools: 'Outils & DevOps',
        tools_desc: 'Workflows efficaces et pipelines de déploiement.'
      },
      projects: {
        title: 'Projets',
        heading: 'Travaux sélectionnés',
        sub: 'Chaque projet reflète mon engagement envers la qualité, la créativité et la rigueur technique.',
        view: 'Voir le projet',
        code: 'Code source',
        items: [
          {
            id: 'wadagni',
            title: 'Jeunesse WADAGNI NATIONAL',
            desc: "Une plateforme moderne et interactive pour le mouvement Jeunesse WADAGNI NATIONAL — présentant la vision, les piliers et les actions de l'organisation pour engager la jeunesse béninoise.",
            tech: ['Laravel', 'Tailwind CSS', 'JavaScript'],
            link: 'https://plateformejw.bj',
            github: null
          },
          {
            id: 'busola',
            title: 'ONG BUSOLA',
            desc: "Site vitrine officiel de l'ONG BUSOLA — canal de communication principal pour les initiatives sociales et humanitaires de l'organisation.",
            tech: ['Django', 'Python', 'CSS'],
            link: 'https://busolaong.com/',
            github: null
          },
          {
            id: 'aed',
            title: 'ONG AED',
            desc: "Plateforme institutionnelle de l'ONG AED — présentant les missions, actions et projets pour renforcer la visibilité et la crédibilité auprès du public et des partenaires.",
            tech: ['WordPress', 'PHP', 'CSS'],
            link: 'https://ongaed.com/',
            github: null
          }
        ]
      },
      contact: {
        title: 'Contact',
        heading: 'Construisons quelque chose ensemble',
        sub: 'Un projet en tête ? Parlez-moi-en. Je serai ravi de vous aider à le concrétiser.',
        name: 'Nom complet',
        email: 'Adresse email',
        placeholder_name: 'Votre nom complet',
        placeholder_email: 'adresse@exemple.com',
        placeholder_subject: 'Sujet de votre message',
        placeholder_message: 'Écrivez votre message ici...',
        subject: 'Sujet',
        message: 'Votre message',
        send: 'Envoyer le message',
        sending: 'Envoi en cours...',
        sent: 'Message envoyé !',
        info_email: 'Email',
        info_phone: 'Téléphone',
        info_location: 'Localisation',
        info_response: 'Réponse sous 24h',
        info_hours: 'Lundi - Vendredi, 9h - 18h',
        info_location_val: 'Parakou, Bénin',
        info_available: 'Disponible pour projets internationaux',
        follow: 'Retrouvez-moi sur',
        available_badge: 'Disponible pour de nouveaux projets'
      },
      footer: {
        copy: '© 2026 Kossivi OUKPANDEYOBI. Tous droits réservés.',
        tagline: 'Des expériences digitales qui convertissent.',
        nav: 'Navigation',
        services: 'Services',
        services_list: ['Développement Web', 'Applications Mobile', 'Consulting Tech', 'Maintenance', 'Formation']
      }
    }
  }
}

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false }
})

export default i18n
