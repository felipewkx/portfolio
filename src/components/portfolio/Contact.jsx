import { motion } from "framer-motion";
import { Mail, MapPin, ArrowUpRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export default function Contact() {
  const { t } = useI18n();

  return (
    <section
      id="contact"
      className="mx-auto max-w-5xl px-4 py-24 sm:px-6 sm:py-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8 }}
        className="glass-strong relative overflow-hidden rounded-[2.5rem] px-6 py-14 text-center gold-glow sm:px-14 sm:py-20"
      >
        <div className="absolute -top-20 left-1/2 -z-10 h-56 w-56 -translate-x-1/2 rounded-full bg-gradient-to-br from-[hsl(42_80%_82%/0.7)] to-transparent blur-3xl animate-soft-glow" />

        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[hsl(36_55%_45%)]">
          {t.contact.eyebrow}
        </span>
        <h2 className="mx-auto mt-4 max-w-2xl text-balance font-heading text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          {t.contact.title}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-pretty leading-relaxed text-muted-foreground">
          {t.contact.body}
        </p>

        <a
          href="mailto:felipewlk@hotmail.com"
          className="group mt-9 inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-[hsl(150_60%_25%)] to-[hsl(165_70%_15%)] px-8 py-4 text-sm font-semibold text-white shadow-[0_8px_28px_hsl(155_65%_20%/0.5)] transition-all duration-300 hover:shadow-[0_12px_36px_hsl(155_65%_20%/0.65)] hover:brightness-105"
        >
          {t.contact.cta}
          <ArrowUpRight
            size={16}
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          <div className="glass-panel flex items-center gap-4 rounded-2xl px-6 py-5 text-left">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[hsl(42_75%_64%)] to-[hsl(36_58%_48%)] text-white">
              <Mail size={18} />
            </span>
            <div>
              <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {t.contact.email}
              </div>
              <a
                href="mailto:felipewlk@hotmail.com"
                className="font-medium text-foreground transition-colors hover:text-[hsl(34_60%_34%)]"
              >
                felipewlk@hotmail.com
              </a>
            </div>
          </div>
          <div className="glass-panel flex items-center gap-4 rounded-2xl px-6 py-5 text-left">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[hsl(42_75%_64%)] to-[hsl(36_58%_48%)] text-white">
              <MapPin size={18} />
            </span>
            <div>
              <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {t.contact.location}
              </div>
              <div className="font-medium text-foreground">
                {t.contact.locationValue}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
