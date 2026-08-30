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
      body: "My passion for cinema and technology has driven me since childhood, demonstrating how technique and art complement each other. Today, I leverage this narrative background to boost my professional creativity. The result is the development of technological tools that are personalized, effective, and dynamic, featuring high-quality aesthetic design.",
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
        "Originally from Campo Grande - MS, I work globally as an audiovisual producer, multimedia manager, and programmer. My focus is using artificial intelligence to build engaging projects. I specialize in front-end development and UX/UI design to turn ideas into easy-to-use digital products. Backed by my studies in audiovisual production, AI, and systems development, I blend creative design with technical skill to deliver smart, complete solutions.",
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
      body: "Minha paixão por cinema e tecnologia me impulsiona desde a infância, demonstrando como a técnica e a arte se complementam. Hoje, utilizo essa bagagem narrativa para potencializar minha criatividade profissional. O resultado é o desenvolvimento de ferramentas tecnológicas personalizadas, eficazes e dinâmicas, com um design estético de alta qualidade.",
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
        "Natural de Campo Grande - MS, atuo globalmente como produtor audiovisual, gestor multimídia e programador. Meu foco é usar a inteligência artificial para construir projetos envolventes. Sou especializado em desenvolvimento front-end e design UX/UI para transformar ideias em produtos digitais fáceis de usar. Com o apoio dos meus estudos em produção audiovisual, IA e desenvolvimento de sistemas, misturo design criativo com habilidade técnica para entregar soluções inteligentes e completas.",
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
