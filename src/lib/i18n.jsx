import React, { createContext, useContext, useEffect, useState } from "react"

const STORAGE_KEY = "fw-portfolio-lang"

const translations = {
  en: {
    nav: {
      summary: "About",
      skills: "Expertise",
      projects: "Work",
      contact: "Contact",
    },
    hero: {
      eyebrow: "AI · System Development · Audiovisual",
      titleA: "Systems built",
      titleB: "where logic meets",
      titleC: "creative aesthetics",
      lead: "I'm Felipe Walker — a Systems Developer bridging the gap between AI, Vibe Coding and UX/UI Design. With a background in audiovisual production, I combine creative aesthetics with robust logic to build high-performance, scalable and visually engaging digital solutions.",
      ctaPrimary: "View Selected Work",
      ctaSecondary: "Get in Touch",
      stat1: "Core disciplines",
      stat2: "Projects shipped",
      stat3: "Built client-side",
    },
    summary: {
      eyebrow: "Professional Summary",
      title: "Bridging AI, code and creative design",
      body: "I'm a Systems Developer working at the intersection of Artificial Intelligence, Vibe Coding and UX/UI Design. My audiovisual background shapes how I approach every product — pairing a strong visual sensibility with robust engineering to deliver solutions that are fast, scalable and genuinely engaging.",
      point1Title: "AI & System Development",
      point1Body:
        "Building scalable, high-performance systems powered by modern AI and clean architecture.",
      point2Title: "UX/UI & Audiovisual",
      point2Body:
        "An audiovisual background driving refined visuals, motion and engaging interfaces.",
      point3Title: "Vibe Coding",
      point3Body:
        "Rapidly turning ideas into working products with AI-assisted, iterative development.",
    },
    skills: {
      eyebrow: "Skills & Expertise",
      title: "Where AI, code and design converge",
      subtitle: "Explore each discipline — every section expands in place.",
    },
    projects: {
      eyebrow: "Featured Work",
      title: "Selected projects",
      subtitle: "A curated selection of products shaped end-to-end.",
      viewLabel: "View case",
    },
    contact: {
      eyebrow: "Let's Talk",
      title: "Let's build something exceptional",
      body: "Available for select projects and collaborations. Reach out and let's create something memorable together.",
      cta: "Send a message",
      email: "Email",
      location: "Location",
      locationValue: "Brazil · Remote",
    },
    footer: {
      tagline: "Premium technology, crafted with intention.",
      rights: "All rights reserved.",
      nav: "Navigation",
      social: "Connect",
    },
  },
  pt: {
    nav: {
      summary: "Sobre",
      skills: "Especialidades",
      projects: "Projetos",
      contact: "Contato",
    },
    hero: {
      eyebrow: "IA · Desenvolvimento de Sistemas · Audiovisual",
      titleA: "Sistemas onde a",
      titleB: "lógica encontra a",
      titleC: "estética criativa",
      lead: "Sou Felipe Walker — Desenvolvedor de Sistemas conectando IA, Vibe Coding e Design UX/UI. Com formação em produção audiovisual, uno estética criativa e lógica robusta para construir soluções digitais de alta performance, escaláveis e visualmente envolventes.",
      ctaPrimary: "Ver Projetos",
      ctaSecondary: "Entrar em Contato",
      stat1: "Áreas de atuação",
      stat2: "Projetos entregues",
      stat3: "Feito client-side",
    },
    summary: {
      eyebrow: "Resumo Profissional",
      title: "Conectando IA, código e design criativo",
      body: "Sou Desenvolvedor de Sistemas atuando na interseção entre Inteligência Artificial, Vibe Coding e Design UX/UI. Minha formação audiovisual molda como abordo cada produto — unindo forte sensibilidade visual a uma engenharia robusta para entregar soluções rápidas, escaláveis e realmente envolventes.",
      point1Title: "IA & Desenvolvimento",
      point1Body:
        "Construção de sistemas escaláveis e de alta performance com IA moderna e arquitetura limpa.",
      point2Title: "UX/UI & Audiovisual",
      point2Body:
        "Uma base audiovisual que impulsiona visuais refinados, movimento e interfaces envolventes.",
      point3Title: "Vibe Coding",
      point3Body:
        "Transformando ideias em produtos funcionais com desenvolvimento iterativo assistido por IA.",
    },
    skills: {
      eyebrow: "Habilidades & Especialidades",
      title: "Onde IA, código e design se encontram",
      subtitle:
        "Explore cada disciplina — cada seção expande na própria página.",
    },
    projects: {
      eyebrow: "Trabalhos em Destaque",
      title: "Projetos selecionados",
      subtitle: "Uma seleção curada de produtos moldados do início ao fim.",
      viewLabel: "Ver case",
    },
    contact: {
      eyebrow: "Vamos Conversar",
      title: "Vamos construir algo excepcional",
      body: "Disponível para projetos e colaborações selecionadas. Entre em contato e vamos criar algo memorável juntos.",
      cta: "Enviar mensagem",
      email: "Email",
      location: "Localização",
      locationValue: "Brasil · Remoto",
    },
    footer: {
      tagline: "Tecnologia premium, criada com intenção.",
      rights: "Todos os direitos reservados.",
      nav: "Navegação",
      social: "Conecte-se",
    },
  },
}

const I18nContext = createContext(null)

export function I18nProvider({ children }) {
  const [lang, setLang] = useState("en")

  useEffect(() => {
    const saved =
      typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null
    if (saved === "en" || saved === "pt") {
      setLang(saved)
    }
  }, [])

  const changeLang = (next) => {
    setLang(next)
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, next)
    }
  }

  const t = translations[lang]

  return (
    <I18nContext.Provider value={{ lang, setLang: changeLang, t }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error("useI18n must be used within I18nProvider")
  return ctx
}
