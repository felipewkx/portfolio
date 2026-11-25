import { motion } from "framer-motion";
import { Code2, Palette, Target } from "lucide-react";

export default function Summary() {
  const points = [
    {
      id: "ai-systems",
      icon: Code2,
      title: "AI & System Development",
      body: "Building scalable, high-performance systems powered by modern AI and clean architecture.",
    },
    {
      id: "ux-audiovisual",
      icon: Palette,
      title: "UX/UI & Audiovisual",
      body: "An audiovisual background driving refined visuals, motion and engaging interfaces.",
    },
    {
      id: "vibe-coding",
      icon: Target,
      title: "Vibe Coding",
      body: "Rapidly turning ideas into working products with AI-assisted, iterative development.",
    },
  ];

  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-3xl text-center"
      >
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[hsl(var(--color-pink))]">
          Felipe Walker
        </span>
        <h2 className="mt-4 text-balance font-heading text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          About Me
        </h2>
        <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
          Driven by a childhood passion for cinema and technology, I learned early on that art and technique go hand in hand. Today, I apply this narrative and analytical perspective to my work. The result is the development of effective, dynamic, and customized technological tools featuring high-quality aesthetic design.
        </p>
      </motion.div>

      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {points.map((p, i) => {
          const Icon = p.icon;
          return (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              className="card-fade-in glass-panel group rounded-3xl p-7 transition-all duration-400 hover:gold-glow hover:-translate-y-1"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[hsl(var(--color-gold-start))] to-[hsl(var(--color-gold-end))] text-white shadow-[0_6px_18px_var(--color-summary-icon-shadow)]">
                <Icon size={22} />
              </div>

              <h3 className="mt-5 font-heading text-xl font-semibold">
                {p.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {p.body}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
