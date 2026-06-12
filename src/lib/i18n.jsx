import React, { createContext, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "fw-portfolio-lang";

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
      titleA: "Code engineering.",
      titleB: "",
      titleC: "Art sensitivity.",
      lead: "Combining Software Development, Artificial Intelligence and Audiovisual to build high-quality digital products. The code and visual design work together to deliver fast, fluid, and visually striking applications.",
      ctaPrimary: "View Featured Work",
      ctaSecondary: "Get in Touch",
      stat1: "Degrees & Certifications",
      stat2: "Years of Experience",
      stat3: "Satisfied Clients",
    },
    summary: {
      eyebrow: "Felipe Walker",
      title: "About Me",
      body: "Hybrid professional with over 10 years of experience connecting Audiovisual and Technology, focused on multiplatform content, Front-End development, and UX/UI. With a background in AI (UFMS), Audiovisual (Ulbra), and Systems Dev (SENAC), I use advanced prompt engineering to optimize code and automate editing workflows. As a Content Strategist and Multimedia Manager, I unify visual narrative, technology, and branding to deliver functional products and high-impact campaigns for your brand.",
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
      title: "Professional Summary",
      subtitle:
        "Hybrid professional with over 10 years of experience connecting Audiovisual and Technology, focused on multiplatform content, Front-End development, and UX/UI. With a background in AI (UFMS), Audiovisual (Ulbra), and Systems Dev (SENAC), I utilize advanced prompt engineering to optimize code and automate editing workflows. As a Content Strategist and Multimedia Manager, I unify visual storytelling, technology, and branding to deliver functional products and high-impact campaigns for your brand.",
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
      titleA: "Engenharia dos códigos.",
      titleB: "",
      titleC: "Sensibilidade da arte.",
      lead: "Combinando Desenvolvimento de Sistemas, Inteligência Artificial e Audiovisual para construir produtos digitais de alta qualidade. O código e o design visual trabalham juntos para entregar aplicações rápidas, fluidas e visualmente marcantes.",
      ctaPrimary: "Ver Projetos Destacados",
      ctaSecondary: "Entrar em Contato",
      stat1: "Diplomas e Certificações",
      stat2: "Anos de Experiência",
      stat3: "Clientes Satisfeitos",
    },
    summary: {
      eyebrow: "Felipe Walker",
      title: "Sobre Mim",
      body: "Meu gosto por artes e tecnologia nasceu logo cedo: dividindo o tempo entre maratonar filmes, mexer no computador, escrever roteiros e divagar sobre os mistérios do universo. Essa veia criativa se reflete até hoje no meu gosto por programação, games, e pela cultura nostálgica dos anos 90 e 2000. Como cinéfilo, acredito que a arte e a tecnologia andam de mãos dadas, pois sempre ditaram o ritmo da minha vida pessoal e profissional.",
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
      title: "Resumo Profissional",
      subtitle:
        "Profissional híbrido com mais de 10 anos de experiência conectando Audiovisual e Tecnologia, focado em conteúdo multiplataforma, desenvolvimento Front-End e UX/UI. Com formação em IA (UFMS), Audiovisual (Ulbra) e Dev de Sistemas (SENAC), utilizo engenharia de prompts avançada para otimizar códigos e automatizar fluxos de edição. Como Estrategista de Conteúdo e Gestor Multimídia, unifico narrativa visual, tecnologia e branding para entregar produtos funcionais e campanhas de alto impacto para sua marca.",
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
};

const I18nContext = createContext(null);

export function I18nProvider({ children }) {
  const [lang, setLang] = useState("en");

  useEffect(() => {
    const saved =
      typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null;
    if (saved === "en" || saved === "pt") {
      setLang(saved);
    }
  }, []);

  const changeLang = (next) => {
    setLang(next);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, next);
    }
  };

  const t = translations[lang];

  return (
    <I18nContext.Provider value={{ lang, setLang: changeLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
