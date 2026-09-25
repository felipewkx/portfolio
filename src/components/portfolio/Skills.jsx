import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useI18n } from "@/lib/i18n";

const disciplines = [
  {
    id: "ai",
    en: {
      title: "Programming",
      summary:
        "Future-proof technology engineered for maximum speed and infinite scale.",
      tags: ["React", "Next.js", "JavaScript", "Node.js", "APIs"],
    },
    pt: {
      title: "Programação",
      summary:
        "Tecnologia preparada para o futuro, projetada para velocidade máxima e escalabilidade infinita.",
      tags: ["React", "Next.js", "JavaScript", "Node.js", "APIs"],
    },
  },
  {
    id: "systems",
    en: {
      title: "Interactive Design",
      summary:
        "Bringing film-grade motion and striking aesthetics together to shape captivating digital experiences.",
      tags: ["Motion", "Video", "Editing", "Storytelling", "Visual Design"],
    },
    pt: {
      title: "Design Interativo",
      summary:
        "Unindo movimento com qualidade cinematográfica e uma estética marcante para criar experiências digitais cativantes.",
      tags: ["Animação", "Vídeo", "Edição", "Narrativa", "Design Visual"],
    },
  },
  {
    id: "design",
    en: {
      title: "AI-Driven",
      summary:
        "AI-powered engineering built to transform raw concepts into market-ready software.",
      tags: ["Neural Networks", "LLMs", "Automation", "AI Models", "Database"],
    },
    pt: {
      title: "Impulsionado por IA",
      summary:
        "Engenharia impulsionada por IA, desenvolvida para transformar conceitos brutos em software pronto para o mercado.",
      tags: [
        "Redes Neurais",
        "LLMs",
        "Automação",
        "Modelos de I.A",
        "Banco de Dados",
      ],
    },
  },
  {
    id: "audiovisual",
    en: {
      title: "Unlimited Curiosity",
      summary: "A creative eye for every detail!",
      tags: [
        "Writing",
        "Exploration",
        "Creativity",
        "Innovation",
        "Artistic Direction",
      ],
    },
    pt: {
      title: "Curiosidade Ilimitada",
      summary: "Um olhar criativo para cada detalhe!",
      tags: [
        "Escrita",
        "Exploração",
        "Criatividade",
        "Inovação",
        "Direção Artística",
      ],
    },
  },
];

export default function Skills() {
  const { t, lang } = useI18n();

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
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[hsl(var(--color-pink))]">
          {t.skills.eyebrow}
        </span>
        <h2 className="mt-4 text-balance font-heading text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          {t.skills.title}
        </h2>
        <p className="mt-4 text-muted-foreground">{t.skills.subtitle}</p>
      </motion.div>

      <div className="mt-12 flex flex-col gap-4">
        {disciplines.map((d, i) => {
          const c = d[lang];
          return (
            <motion.details
              key={d.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              className="card-fade-in resume-item glass-panel group overflow-hidden rounded-3xl transition-all duration-300 hover:gold-glow"
            >
              <summary className="flex items-center justify-between gap-4 px-6 py-5 sm:px-8">
                <div className="flex items-center gap-4">
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[hsl(var(--color-gold-start))] to-[hsl(var(--color-gold-end))]
 font-heading text-sm font-bold text-white"
                  >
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
                  className="resume-chevron shrink-0 text-[hsl(var(--color-pink)/0.5)] transition-transform duration-300"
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
                      className="rounded-full border-[var(--color-tag-border)] bg-[var(--color-tag-background)] px-3 py-1 text-xs font-medium text-[var(--color-tag-text)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.details>
          );
        })}
      </div>
    </section>
  );
}
