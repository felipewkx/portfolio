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
      body: "I have always been driven by innovation and imagination. As a child, I split my time between watching movies and tinkering with computers. That essence remains alive today: I am a programmer and a cinephile, drawing on my background to create unique and creative solutions.",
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
        "Technology and media professional with over a decade of experience blending audiovisual production with software engineering. My core strengths are multiplatform content, Front-End development, and intuitive UX/UI design. Supported by specialized academic training in Artificial Intelligence (UFMS), Audiovisual Production (Ulbra), and Systems Development (SENAC), I merge these areas to optimize code and automate complex workflows. By leveraging emerging AI tools, I deliver highly efficient and innovative digital products.",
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
      body: "Sempre fui movido pela inovação e pela imaginação. Na infância, dividia as horas entre assistir filmes e mexer em computadores. Hoje, essa essência continua viva: sou programador, cinéfilo e uso a minha bagagem para me inspirar a criar soluções únicas e criativas.",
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
        "Profissional de tecnologia e mídia com mais de uma década de experiência na integração de produção audiovisual e engenharia de software. Minhas principais competências abrangem conteúdo multiplataforma, desenvolvimento Front-End e design de UX/UI intuitivo. Com base em uma formação acadêmica especializada em Inteligência Artificial (UFMS), Produção Audiovisual (Ulbra) e Desenvolvimento de Sistemas (SENAC), combino essas áreas para otimizar códigos e automatizar fluxos de trabalho complexos. Ao utilizar ferramentas emergentes de IA, entrego produtos digitais altamente eficientes e inovadores.",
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
