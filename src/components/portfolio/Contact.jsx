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
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[hsl(var(--color-pink))]">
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
          className="group mt-9 inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-[hsl(var(--color-green-start))] to-[hsl(var(--color-green-end))] px-8 py-4 text-sm font-semibold text-white shadow-[0_8px_28px_hsl(var(--color-green-end)/0.2)] transition-all duration-300 hover:shadow-[0_12px_36px_hsl(var(--color-green-start)/0.3)] hover:-translate-y-0.5"
        >
          {t.contact.cta}
          <ArrowUpRight
            size={16}
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          <div className="glass-panel flex items-center gap-4 rounded-2xl px-6 py-5 text-left">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[hsl(var(--color-gold-start))] to-[hsl(var(--color-gold-end))] text-white">
              <Mail size={18} />
            </span>
            <div>
              <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {t.contact.email}
              </div>
              <a
                href="mailto:felipewlk@hotmail.com"
                className="font-medium text-foreground transition-colors hover:text-[hsl(var(--color-pink))]"
              >
                felipewlk@hotmail.com
              </a>
            </div>
          </div>
          <div className="glass-panel flex items-center gap-4 rounded-2xl px-6 py-5 text-left">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[hsl(var(--color-gold-start))] to-[hsl(var(--color-gold-end))] text-white">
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
