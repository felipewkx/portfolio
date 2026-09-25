import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useI18n } from "@/lib/i18n";

const projects = [
  {
    id: "p1",
    image: "/project-1.png",
    year: "2026",
    href: "https://orioncoldres.com.br/",
    en: {
      title: "Orion Coldres",
      category: "Commercial Catalog",
      desc: "Commercial catalog platform.",
    },
    pt: {
      title: "Orion Coldres",
      category: "Catálogo Comercial",
      desc: "Plataforma de catálogo comercial.",
    },
  },
  {
    id: "p2",
    image: "/project-2.png",
    year: "2026",
    href: "https://psicoferwalker.vercel.app/",
    en: {
      title: "Psychologist Fernanda",
      category: "Professional Website",
      desc: "Professional psychology website.",
    },
    pt: {
      title: "Psicóloga Fernanda",
      category: "Site Profissional",
      desc: "Site profissional de psicologia.",
    },
  },
  {
    id: "p3",
    image: "/project-3.png",
    year: "2026",
    href: "https://felipewkx.github.io/poke-trunfo/",
    en: {
      title: "PokeTrumps",
      category: "Card Game",
      desc: "Play with Pokémon cards.",
    },
    pt: {
      title: "PokeTrunfo",
      category: "Jogo de Cartas",
      desc: "Jogue com cartas Pokémon.",
    },
  },
  {
    id: "p4",
    image: "/project-4.png",
    year: "2026",
    href: "https://felipewkx.github.io/blockbuster-hub/",
    en: {
      title: "Blockbuster Hub",
      category: "Entertainment Platform",
      desc: "Make your Top 5.",
    },
    pt: {
      title: "Locadora Hub",
      category: "Plataforma de Entretenimento",
      desc: "Monte seus 5 favoritos.",
    },
  },
  {
    id: "p5",
    image: "/project-5.png",
    year: "2026",
    href: "https://felipewkx.github.io/world-cup-2026/",
    en: {
      title: "World Cup 2026 Simulator",
      category: "Championship Simulation",
      desc: "Generate results.",
    },
    pt: {
      title: "Simulador da Copa 2026",
      category: "Simulação de Campeonato",
      desc: "Gere resultados.",
    },
  },
  {
    id: "p6",
    image: "/project-6.png",
    year: "2026",
    href: "https://felipewkx.github.io/homework-reminder/",
    en: {
      title: "Homework Reminder",
      category: "Productivity App",
      desc: "Never forget your homework again.",
    },
    pt: {
      title: "Lembrete de Tarefas",
      category: "App de Produtividade",
      desc: "Nunca mais esqueça suas tarefas.",
    },
  },
  {
    id: "p7",
    image: "/project-7.png",
    year: "2026",
    href: "https://felipewkx.github.io/mosquito-game/",
    en: {
      title: "Mosquito Game",
      category: "Clicking Game",
      desc: "Play hunting mosquitoes.",
    },
    pt: {
      title: "Jogo do Mosquito",
      category: "Jogo de Clicar",
      desc: "Jogue caçando mosquitos.",
    },
  },
];

export default function Projects() {
  const { t, lang } = useI18n();
  // Paginação unificada: começamos com 4 projetos
  // e revelamos em blocos de 4 (4 → 8 → 12 …), para Mobile e Desktop.
  const [visibleCount, setVisibleCount] = useState(4);
  const PER_PAGE = 4;

  return (
    <section
      id="work"
      className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-3xl text-center"
      >
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[hsl(var(--color-pink))]">
          {t.projects.eyebrow}
        </span>
        <h2 className="mt-4 text-balance font-heading text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          {t.projects.title}
        </h2>
        <p className="mt-4 text-muted-foreground">{t.projects.subtitle}</p>
      </motion.div>

      {/* Grid: 1 coluna no Mobile, 4 colunas no Desktop */}
      <div className="mx-auto mt-14 grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-4">
        {projects.slice(0, visibleCount).map((p, i) => {
          const c = p[lang];
          return (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              className="card-fade-in group glass-panel relative flex h-full flex-col overflow-hidden rounded-3xl transition-all duration-500 hover:gold-glow hover:-translate-y-2"
            >
              {/* Linha de destaque no topo, revelada no hover */}
              <span className="pointer-events-none absolute inset-x-8 top-0 z-10 h-px bg-gradient-to-r from-transparent via-[hsl(var(--color-blue))] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              {/* Imagem em largura total */}
              <div className="relative m-3 mb-0 overflow-hidden rounded-2xl bg-[var(--color-image-overlay)]">
                <div className="overflow-hidden">
                  <img
                    src={p.image || "/placeholder.svg"}
                    alt={`${c.title} — ${c.category}`}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                </div>

                {/* Velatura suave sobre a imagem para legibilidade */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-image-overlay-strong)] via-[var(--color-image-overlay-soft)] to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90" />

                {/* Badge de ano */}
                <span className="glass-strong absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold text-foreground transition-colors duration-300 group-hover:border-[hsl(var(--color-pink)/0.5)]">
                  {p.year}
                </span>
              </div>

              {/* Conteúdo */}
              <div className="flex flex-1 flex-col px-5 pb-6 pt-4">
                <span className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[hsl(var(--color-pink))]">
                  {c.category}
                </span>
                <h3 className="mt-2 font-heading text-xl font-bold leading-snug tracking-tight text-foreground">
                  {c.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {c.desc}
                </p>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[hsl(var(--color-pink))] transition-all duration-300 hover:text-[hsl(var(--color-pink-bright))]"
                >
                  {t.projects.viewLabel}
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Botão "Mostrar mais" com paginação de 4 em 4 */}
      {visibleCount < projects.length && (
        <div className="mt-14 flex justify-center">
          <button
            onClick={() => setVisibleCount((prev) => prev + PER_PAGE)}
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[hsl(var(--color-gold-start))] to-[hsl(var(--color-gold-end))] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-[hsl(var(--color-gold-button-shadow))] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[hsl(var(--color-gold-button-shadow-hover))] active:translate-y-0 active:scale-95"
          >
            {lang === "pt" ? "Mostrar mais" : "Show more"}
            <ChevronDown
              size={16}
              className="transition-transform duration-300 group-hover:translate-y-0.5"
            />
          </button>
        </div>
      )}
    </section>
  );
}
