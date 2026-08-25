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
      titleA: "Creative Spirit.",
      titleB: "",
      titleC: "Trusted Results.",
      lead: "Combining Software Development, Artificial Intelligence and Audiovisual to build high-quality digital products.",
      ctaPrimary: "Main Projects",
      ctaSecondary: "Get in Touch",
      stat1: "Degrees & Certifications",
      stat2: "Years of Experience",
      stat3: "Satisfied Clients",
    },
    summary: {
      eyebrow: "Felipe Walker",
      title: "About Me",
      body: "Innovation and creativity have always been the pillars of my journey. Since childhood, I have balanced an interest in technology with a passion for cinema. Today, I work as a programmer and use this cultural background as a source of inspiration to develop unique and efficient technological solutions.",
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
        "Originally from Campo Grande, MS (Brazil), I now work worldwide as an audiovisual producer, multimedia manager, and systems developer (Dev/Programmer). My work focuses on using Artificial Intelligence to create images and videos, automate marketing and advertising processes, and build websites and applications, always integrating multimedia and code. Specializing in AI, Front-End, and UX/UI, I leverage modern prompts to program and optimize processes, automate workflows, and develop efficient, scalable, and intuitive digital products. My degrees in Audiovisual Production and Artificial Intelligence, combined with a certification in Systems Development, allow me to blend creativity, logic, and user experience into innovative solutions.",
    },
    projects: {
      eyebrow: "Featured Work",
      title: "Main Projects",
      subtitle: "",
      viewLabel: "Access",
    },
    contact: {
      eyebrow: "Let's Talk",
      title: "Contact",
      body: "Available for select projects and collaborations. Reach out and let's create something memorable together.",
      cta: "Send a message",
      email: "Email",
      location: "Location",
      locationValue: "Brazil · Remote",
    },
    footer: {
      tagline: "Creative Spirit. Trusted Results.",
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
      titleA: "Espírito Criativo.",
      titleB: "",
      titleC: "Resultados Confiáveis.",
      lead: "Combinando Desenvolvimento de Sistemas, Inteligência Artificial e Audiovisual para construir produtos digitais de alta qualidade.",
      ctaPrimary: "Principais Projetos",
      ctaSecondary: "Entrar em Contato",
      stat1: "Diplomas e Certificações",
      stat2: "Anos de Experiência",
      stat3: "Clientes Satisfeitos",
    },
    summary: {
      eyebrow: "Felipe Walker",
      title: "Sobre Mim",
      body: "A inovação e a criatividade sempre foram os pilares da minha trajetória. Desde a infância, concilio o interesse pela tecnologia com a paixão pelo cinema. Hoje, atuo como programador e trago esse repertório cultural como fonte de inspiração para o desenvolvimento de soluções tecnológicas únicas e eficientes.",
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
        "Natural de Campo Grande, MS (Brasil), hoje atuo globalmente como produtor audiovisual, gerente multimídia e desenvolvedor de sistemas (Dev/Programador). Meu trabalho é focado no uso de Inteligência Artificial para criar imagens e vídeos, automatizar processos de marketing e publicidade, e construir sites e aplicativos, sempre integrando multimídia e código. Especializado em IA, Front-End e UX/UI, utilizo prompts modernos para programar e otimizar processos, automatizar fluxos de trabalho e desenvolver produtos digitais eficientes, escaláveis e intuitivos. Minhas formações em Produção Audiovisual e Inteligência Artificial, combinadas com uma certificação em Desenvolvimento de Sistemas, me permitem unir criatividade, lógica e experiência do usuário em soluções inovadoras.",
    },
    projects: {
      eyebrow: "Trabalhos em Destaque",
      title: "Principais Projetos",
      subtitle: "",
      viewLabel: "Acessar",
    },
    contact: {
      eyebrow: "Vamos Conversar",
      title: "Contato",
      body: "Disponível para projetos e colaborações selecionadas. Entre em contato e vamos criar algo memorável juntos.",
      cta: "Enviar mensagem",
      email: "Email",
      location: "Localização",
      locationValue: "Brasil · Remoto",
    },
    footer: {
      tagline: "Espírito Criativo. Resultados Confiáveis.",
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
