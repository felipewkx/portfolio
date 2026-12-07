import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function Hero() {
  const stats = [
    { value: "5+", label: "Degrees & Certifications" },
    { value: "10+", label: "Years of Experience" },
    { value: "100%", label: "Satisfied Clients" },
  ];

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
        <span className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium tracking-wide text-[hsl(var(--color-lime))]">
          <Sparkles size={14} />
          AI · System Development · Audiovisual
        </span>

        <h1 className="text-gradient-gold mt-6 text-balance font-heading text-4xl md:text-5xl font-bold leading-[1.05] tracking-tight pr-4">
          {" "}
          Creative Spirit. <br />{" "}
          <span className="text-gradient-gold pr-2"> Trusted Results. </span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
          Combining Software Development, Artificial Intelligence and Audiovisual to build high-quality digital products.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
          <a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-[hsl(var(--color-blue-soft))] to-[hsl(var(--color-blue-deep))] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_8px_28px_hsl(var(--color-cta-shadow))] transition-all duration-300 hover:shadow-[0_12px_36px_hsl(var(--color-cta-shadow-hover))] hover:brightness-105"
          >
            Main Projects
          </a>

          <a
            href="#contact"
            className="glass-panel inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 hover:gold-glow"
          >
            Get in Touch
          </a>
        </div>

        <div className="mt-12 grid grid-cols-3 gap-3 sm:max-w-md lg:mx-0">
          {stats.map((s) => (
            <div
              key={s.label}
              className="glass-panel rounded-2xl px-3 py-4 text-center"
            >
              <div className="text-gradient-gold font-heading text-3xl font-bold inline-block pr-1">
                {" "}
                {s.value}{" "}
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
          <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-[hsl(var(--color-navy-glow-start))] to-[hsl(var(--color-navy-glow-end))] blur-2xl animate-soft-glow" />
          <div className="animate-float-slow">
            <div className="glass-strong overflow-hidden rounded-[2rem] p-3 navy-glow">
              <img
                src={`${import.meta.env.BASE_URL}hero-portrait.png`}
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
  );
}
