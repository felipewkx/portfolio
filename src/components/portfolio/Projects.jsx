import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";

const projects = [
  {
    id: "p1",
    image: "project-1.png",
    year: "2026",
    href: "https://orioncoldres.com.br/",
    title: "Orion Coldres",
    category: "Commercial Catalog",
    projectType: "commercial",
    desc: "Commercial catalog platform.",
  },
  {
    id: "p2",
    image: "project-2.png",
    year: "2026",
    href: "https://psicoferwalker.vercel.app/",
    title: "Psychologist Fernanda",
    category: "Professional Website",
    projectType: "commercial",
    desc: "Professional psychology website.",
  },
  {
    id: "p3",
    image: "project-3.png",
    year: "2026",
    href: "https://felipewkx.github.io/poke-trunfo/",
    title: "PokeTrumps",
    category: "Card Game",
    projectType: "conceptual",
    desc: "Play with Pokémon cards.",
  },
  {
    id: "p4",
    image: "project-4.png",
    year: "2026",
    href: "https://felipewkx.github.io/blockbuster-hub/",
    title: "Blockbuster Hub",
    category: "Entertainment Platform",
    projectType: "conceptual",
    desc: "Make your Top 5.",
  },
  {
    id: "p5",
    image: "project-5.png",
    year: "2026",
    href: "https://felipewkx.github.io/world-cup-2026/",
    title: "World Cup 2026 Simulator",
    category: "Championship Simulation",
    projectType: "conceptual",
    desc: "Generate results.",
  },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState(null);
  const [visibleCount, setVisibleCount] = useState(4);
  const PER_PAGE = 4;
  const categories = [
    { id: "commercial", label: "Commercial Projects" },
    { id: "conceptual", label: "Conceptual Projects" },
  ];
  const selectedProjects = projects.filter(
    (project) => project.projectType === activeCategory,
  );

  const toggleCategory = (category) => {
    setActiveCategory((current) => (current === category ? null : category));
    setVisibleCount(4);
  };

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
          Featured Work
        </span>
        <h2 className="mt-4 text-balance font-heading text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          Projects
        </h2>
        <p className="mt-4 text-muted-foreground"></p>
      </motion.div>

      <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
        {categories.map((category) => {
          const isActive = activeCategory === category.id;

          return (
            <button
              key={category.id}
              type="button"
              onClick={() => toggleCategory(category.id)}
              aria-expanded={isActive}
              aria-controls="project-list"
              className={`group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 ${
                isActive
                  ? "bg-gradient-to-br from-[hsl(var(--color-blue-soft))] to-[hsl(var(--color-blue-deep))] text-white shadow-[0_8px_28px_hsl(var(--color-cta-shadow))]"
                  : "glass-panel text-foreground hover:gold-glow"
              }`}
            >
              {category.label}
              <ChevronDown
                size={16}
                className={`transition-transform duration-300 ${
                  isActive ? "rotate-180" : ""
                }`}
              />
            </button>
          );
        })}
      </div>

      <AnimatePresence initial={false}>
        {activeCategory && (
          <motion.div
            key="project-list"
            id="project-list"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="mx-auto mt-10 grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-4">
              {selectedProjects.slice(0, visibleCount).map((p, i) => (
                <motion.article
                  key={p.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.55, delay: i * 0.08 }}
                  className="card-fade-in group glass-panel relative flex h-full flex-col overflow-hidden rounded-3xl transition-all duration-500 hover:gold-glow hover:-translate-y-2"
                >
                  <span className="pointer-events-none absolute inset-x-8 top-0 z-10 h-px bg-gradient-to-r from-transparent via-[hsl(var(--color-blue))] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  <div className="relative m-3 mb-0 overflow-hidden rounded-2xl bg-[var(--color-image-overlay)]">
                    <div className="overflow-hidden">
                      <img
                        src={`${import.meta.env.BASE_URL}${p.image || "placeholder.svg"}`}
                        alt={`${p.title} — ${p.category}`}
                        className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                    </div>

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-image-overlay-strong)] via-[var(--color-image-overlay-soft)] to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90" />

                    <span className="glass-strong absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold text-foreground transition-colors duration-300 group-hover:border-[hsl(var(--color-pink)/0.5)]">
                      {p.year}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col px-5 pb-6 pt-4">
                    <span className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[hsl(var(--color-pink))]">
                      {p.category}
                    </span>
                    <h3 className="mt-2 font-heading text-xl font-bold leading-snug tracking-tight text-foreground">
                      {p.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {p.desc}
                    </p>
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[hsl(var(--color-pink))] transition-all duration-300 hover:text-[hsl(var(--color-pink-bright))]"
                    >
                      Access
                      <ArrowUpRight
                        size={16}
                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>

            {visibleCount < selectedProjects.length && (
              <div className="mt-14 flex justify-center">
                <button
                  onClick={() => setVisibleCount((prev) => prev + PER_PAGE)}
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[hsl(var(--color-gold-start))] to-[hsl(var(--color-gold-end))] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-[hsl(var(--color-gold-button-shadow))] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[hsl(var(--color-gold-button-shadow-hover))] active:translate-y-0 active:scale-95"
                >
                  Show more
                  <ChevronDown
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-y-0.5"
                  />
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
