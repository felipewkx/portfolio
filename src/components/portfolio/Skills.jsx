import { motion } from "framer-motion"
import { ChevronDown } from "lucide-react"
import { useI18n } from "@/lib/i18n"

const disciplines = [
  {
    id: "ai",
    en: {
      title: "Artificial Intelligence",
      summary: "Intelligence woven into products",
      body: "Integrating AI into real-world products — from LLM-powered features and prompt engineering to AI-assisted workflows that accelerate delivery without sacrificing quality.",
      tags: ["LLMs", "Prompt Engineering", "AI SDK", "Automation", "RAG"],
    },
    pt: {
      title: "Inteligência Artificial",
      summary: "Inteligência integrada aos produtos",
      body: "Integração de IA em produtos reais — de funcionalidades com LLMs e engenharia de prompts a fluxos assistidos por IA que aceleram a entrega sem abrir mão da qualidade.",
      tags: ["LLMs", "Engenharia de Prompt", "AI SDK", "Automação", "RAG"],
    },
  },
  {
    id: "systems",
    en: {
      title: "System Development",
      summary: "Robust logic, built to scale",
      body: "Designing and building high-performance, scalable systems with clean architecture. Modern web stacks, solid logic and maintainable code at the core of every solution.",
      tags: ["React", "Next.js", "JavaScript", "Node.js", "APIs"],
    },
    pt: {
      title: "Desenvolvimento de Sistemas",
      summary: "Lógica robusta, feita para escalar",
      body: "Concepção e construção de sistemas escaláveis e de alta performance com arquitetura limpa. Stacks web modernas, lógica sólida e código sustentável no centro de cada solução.",
      tags: ["React", "Next.js", "JavaScript", "Node.js", "APIs"],
    },
  },
  {
    id: "design",
    en: {
      title: "UX/UI Design & Vibe Coding",
      summary: "Where form meets function",
      body: "Translating ideas into engaging interfaces with a refined visual language. Rapid, AI-assisted iteration (Vibe Coding) to move from concept to polished product fast.",
      tags: ["UX/UI", "Vibe Coding", "Figma", "Prototyping", "Design Systems"],
    },
    pt: {
      title: "Design UX/UI & Vibe Coding",
      summary: "Onde forma encontra função",
      body: "Transformando ideias em interfaces envolventes com uma linguagem visual refinada. Iteração rápida assistida por IA (Vibe Coding) para sair do conceito ao produto polido com agilidade.",
      tags: [
        "UX/UI",
        "Vibe Coding",
        "Figma",
        "Prototipagem",
        "Design Systems",
      ],
    },
  },
  {
    id: "audiovisual",
    en: {
      title: "Audiovisual Production",
      summary: "A creative eye for every detail",
      body: "A background in audiovisual production that shapes how I craft motion, visuals and storytelling — bringing cinematic sensibility into digital experiences.",
      tags: ["Motion", "Video", "Editing", "Storytelling", "Visual Design"],
    },
    pt: {
      title: "Produção Audiovisual",
      summary: "Um olhar criativo para cada detalhe",
      body: "Uma base em produção audiovisual que molda como crio movimento, visuais e narrativa — trazendo sensibilidade cinematográfica para as experiências digitais.",
      tags: ["Motion", "Vídeo", "Edição", "Narrativa", "Design Visual"],
    },
  },
]

export default function Skills() {
  const { t, lang } = useI18n()

  return (
    <section
      id="expertise"
      className="mx-auto max-w-4xl px-4 py-24 sm:px-6 sm:py-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="text-center"
      >
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[hsl(36_55%_45%)]">
          {t.skills.eyebrow}
        </span>
        <h2 className="mt-4 text-balance font-heading text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          {t.skills.title}
        </h2>
        <p className="mt-4 text-muted-foreground">{t.skills.subtitle}</p>
      </motion.div>

      <div className="mt-12 flex flex-col gap-4">
        {disciplines.map((d, i) => {
          const c = d[lang]
          return (
            <motion.details
              key={d.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="resume-item glass-panel group overflow-hidden rounded-3xl transition-all duration-300 hover:gold-glow"
            >
              <summary className="flex items-center justify-between gap-4 px-6 py-5 sm:px-8">
                <div className="flex items-center gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[hsl(42_75%_64%)] to-[hsl(36_58%_48%)] font-heading text-sm font-bold text-white">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-heading text-xl font-semibold leading-tight">
                      {c.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{c.summary}</p>
                  </div>
                </div>
                <ChevronDown
                  size={20}
                  className="resume-chevron shrink-0 text-[hsl(36_55%_48%)] transition-transform duration-300"
                />
              </summary>
              <div className="px-6 pb-6 pl-[4.75rem] sm:px-8 sm:pl-[5.25rem]">
                <div className="mb-4 h-px shimmer-line" />
                <p className="text-pretty leading-relaxed text-muted-foreground">
                  {c.body}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {c.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[hsl(38_50%_80%)] bg-[hsl(42_60%_94%/0.7)] px-3 py-1 text-xs font-medium text-[hsl(34_40%_38%)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.details>
          )
        })}
      </div>
    </section>
  )
}
