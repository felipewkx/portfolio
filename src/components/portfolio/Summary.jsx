import { motion } from "framer-motion";
import { Code2, Palette, Target } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export default function Summary() {
  const { t } = useI18n();

  const points = [
    {
      id: "ai-systems",
      icon: Code2,
      title: t.summary.point1Title,
      body: t.summary.point1Body,
    },
    {
      id: "ux-audiovisual",
      icon: Palette,
      title: t.summary.point2Title,
      body: t.summary.point2Body,
    },
    {
      id: "vibe-coding",
      icon: Target,
      title: t.summary.point3Title,
      body: t.summary.point3Body,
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
          {t.summary.eyebrow}
        </span>
        <h2 className="mt-4 text-balance font-heading text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          {t.summary.title}
        </h2>
        <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
          {t.summary.body}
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
