import { motion } from "framer-motion"
import { ArrowDown, Sparkles } from "lucide-react"
import { useI18n } from "@/lib/i18n"

export default function Hero() {
  const { t } = useI18n()

  const stats = [
    { value: "3", label: t.hero.stat1 },
    { value: "10+", label: t.hero.stat2 },
    { value: "100%", label: t.hero.stat3 },
  ]

  return (
    <section
      id="top"
      className="relative mx-auto flex min-h-screen max-w-6xl flex-col items-center px-4 pb-20 pt-32 sm:px-6 sm:pt-40 lg:flex-row lg:gap-12 lg:pt-44"
    >
      {/* Copy */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1 text-center lg:text-left"
      >
        <span className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium tracking-wide text-[hsl(36_55%_40%)]">
          <Sparkles size={14} />
          {t.hero.eyebrow}
        </span>

        <h1 className="mt-6 text-balance font-heading text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
          {t.hero.titleA}
          <br />
          {t.hero.titleB}{" "}
          <span className="text-gradient-gold italic">{t.hero.titleC}</span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
          {t.hero.lead}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
          <a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-[hsl(42_72%_58%)] to-[hsl(36_58%_46%)] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_8px_28px_hsl(38_64%_52%/0.4)] transition-all duration-300 hover:shadow-[0_12px_36px_hsl(38_64%_52%/0.55)] hover:brightness-105"
          >
            {t.hero.ctaPrimary}
            <ArrowDown
              size={16}
              className="transition-transform group-hover:translate-y-0.5"
            />
          </a>
          <a
            href="#contact"
            className="glass-panel inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 hover:gold-glow"
          >
            {t.hero.ctaSecondary}
          </a>
        </div>

        <div className="mt-12 grid grid-cols-3 gap-3 sm:max-w-md lg:mx-0">
          {stats.map((s) => (
            <div
              key={s.label}
              className="glass-panel rounded-2xl px-3 py-4 text-center"
            >
              <div className="text-gradient-gold font-heading text-3xl font-bold">
                {s.value}
              </div>
              <div className="mt-1 text-[11px] font-medium leading-tight text-muted-foreground">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Floating portrait */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative mt-14 flex-1 lg:mt-0"
      >
        <div className="relative mx-auto max-w-sm">
          <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-[hsl(42_80%_82%/0.7)] to-[hsl(38_60%_72%/0.4)] blur-2xl animate-soft-glow" />
          <div className="animate-float-slow">
            <div className="glass-strong overflow-hidden rounded-[2rem] p-3 gold-glow">
              <img
                src="/hero-portrait.png"
                alt="Portrait of Felipe Walker"
                className="h-auto w-full rounded-[1.4rem] object-cover"
              />
            </div>
          </div>

          <motion.div
            className="glass-strong absolute -left-4 top-12 rounded-2xl px-4 py-3 sm:-left-8"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="font-heading text-xl font-bold text-gradient-gold">
              AI
            </div>
            <div className="text-[10px] font-medium text-muted-foreground">
              + Systems
            </div>
          </motion.div>

          <motion.div
            className="glass-strong absolute -right-3 bottom-16 rounded-2xl px-4 py-3 sm:-right-6"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="font-heading text-xl font-bold text-gradient-gold">
              UX/UI
            </div>
            <div className="text-[10px] font-medium text-muted-foreground">
              + Audiovisual
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
