import { Github, Linkedin, Instagram } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Zap } from "lucide-react";

export default function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();

  const navLinks = [
    { href: "#about", label: t.nav.summary },
    { href: "#expertise", label: t.nav.skills },
    { href: "#work", label: t.nav.projects },
    { href: "#contact", label: t.nav.contact },
  ];

  const socials = [
    { icon: Github, label: "GitHub", href: "https://github.com/felipewkx" },
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://linkedin.com/in/felipewkx",
    },
    {
      icon: Instagram,
      label: "Instagram",
      href: "https://instagram.com/dev.felipewkx",
    },
  ];

  return (
    <footer className="px-4 pb-6 sm:px-6">
      <div className="glass-strong mx-auto max-w-6xl rounded-[2rem] px-6 py-10 sm:px-10 sm:py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[hsl(150_60%_25%)] to-[hsl(165_70%_15%)] text-white">
                <Zap className="h-5 w-5 fill-current" />
              </span>

              <span className="font-heading text-lg font-semibold tracking-tight">
                Felipe Walker
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {t.footer.tagline}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[hsl(36_55%_45%)]">
              {t.footer.nav}
            </h4>
            <ul className="mt-4 flex flex-col gap-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[hsl(36_55%_45%)]">
              {t.footer.social}
            </h4>
            <div className="mt-4 flex flex-col gap-2">
              {socials.map((s) => {
                const Icon = s.icon;

                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="glass-panel inline-flex w-fit items-center gap-2 rounded-full px-6 py-3 text-foreground transition-all duration-300 hover:gold-glow hover:-translate-y-0.5"
                  >
                    <Icon size={16} />

                    <span className="text-[11px] font-medium tracking-wide text-muted-foreground">
                      {s.label}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 h-px shimmer-line" />
        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-xs text-muted-foreground sm:flex-row">
          <span>
            © {year} - {t.footer.rights}
          </span>
          <span className="font-heading italic"></span>
        </div>
      </div>
    </footer>
  );
}
