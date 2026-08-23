import { useState } from "react"; // Importação adicionada aqui
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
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
      category: "Championship Simulator",
      desc: "Simulation of the 2026 World Cup.",
    },
    pt: {
      title: "Simulador Copa do Mundo 2026",
      category: "Simulador de Campeonato",
      desc: "Simulação da Copa do Mundo 2026.",
    },
  },
  {
    id: "p6",
    image: "/project-6.png",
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
  // Estado para controlar quantos projetos começam visíveis (no caso, 2)
  const [visibleCount, setVisibleCount] = useState(2);

  return (
    <section
      id="work"
      className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-3xl text-center"
      >
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[hsl(217_91%_45%)]">
          {t.projects.eyebrow}
        </span>
        <h2 className="mt-4 text-balance font-heading text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          {t.projects.title}
        </h2>
        <p className="mt-4 text-muted-foreground">{t.projects.subtitle}</p>
      </motion.div>

      {/* Grid de Projetos usando .slice() para renderizar apenas os visíveis */}
      <div className="mx-auto mt-14 grid max-w-md gap-7 sm:grid-cols-2">
        {projects.slice(0, visibleCount).map((p, i) => {
          const c = p[lang];
          return (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="glass-panel group flex flex-col overflow-hidden rounded-3xl transition-all duration-500 hover:gold-glow hover:-translate-y-2"
            >
              <div className="relative overflow-hidden rounded-t-3xl p-3 bg-black/20">
                <div className="overflow-hidden rounded-2xl flex justify-center">
                  <img
                    src={p.image || "/placeholder.svg"}
                    alt={`${c.title} — ${c.category}`}
                    className="aspect-[4/3] w-1/2 object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <span className="glass-strong absolute right-5 top-5 rounded-full px-3 py-1 text-xs font-semibold text-foreground">
                  {p.year}
                </span>
              </div>
              <div className="flex flex-1 flex-col px-6 pb-6 pt-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[hsl(217_91%_60%)]">
                  {c.category}
                </span>
                <h3 className="mt-2 font-heading text-2xl font-semibold">
                  {c.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {c.desc}
                </p>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[hsl(217_91%_42%)] transition-colors hover:text-[hsl(217_91%_45%)]"
                >
                  {t.projects.viewLabel}
                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Botão "Mostrar mais" condicional e centralizado adicionado aqui */}
      {visibleCount < projects.length && (
        <div className="mt-12 flex justify-center">
          <button
            onClick={() => setVisibleCount((prev) => prev + 2)}
            className="rounded-full bg-[hsl(217_91%_45%)] px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[hsl(217_91%_40%)] hover:shadow-lg active:scale-95"
          >
            {lang === "pt" ? "Mostrar mais" : "Show more"}
          </button>
        </div>
      )}
    </section>
  );
}
