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
    {
      icon: (props) => (
        <>
          <svg width="0" height="0" className="absolute">
            <defs>
              <linearGradient id="git-g" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--color-github-start)" />
                <stop offset="100%" stopColor="var(--color-white)" />
              </linearGradient>
            </defs>
          </svg>
          <Github {...props} stroke="url(#git-g)" />
        </>
      ),
      label: "GitHub",
      href: "https://github.com/felipewkx",
    },
    {
      icon: (props) => (
        <>
          <svg width="0" height="0" className="absolute">
            <defs>
              <linearGradient id="lnk-g" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--color-linkedin-start)" />
                <stop offset="100%" stopColor="var(--color-linkedin-end)" />
              </linearGradient>
            </defs>
          </svg>
          <Linkedin {...props} stroke="url(#lnk-g)" />
        </>
      ),
      label: "LinkedIn",
      href: "https://linkedin.com/in/felipewkx",
    },
    {
      icon: (props) => (
        <>
          <svg width="0" height="0" className="absolute">
            <defs>
              <linearGradient id="ins-g" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--color-instagram-start)" />
                <stop offset="50%" stopColor="var(--color-instagram-middle)" />
                <stop offset="100%" stopColor="var(--color-instagram-end)" />
              </linearGradient>
            </defs>
          </svg>
          <Instagram {...props} stroke="url(#ins-g)" />
        </>
      ),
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
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[var(--color-icon-dark)] via-[var(--color-icon-mid)] to-[var(--color-icon-dark)] border border-[var(--color-icon-border)] shadow-[0_0_15px_var(--color-icon-shadow)]">
                <svg width="0" height="0" className="absolute">
                  <linearGradient
                    id="matrix-g"
                    x1="0%"
                    y1="100%"
                    x2="0%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="var(--color-gold-dark)" />
                    <stop offset="100%" stopColor="var(--color-gold-bright)" />
                  </linearGradient>
                </svg>
                <Zap className="h-5 w-5" stroke="url(#matrix-g)" />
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
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--color-pink))]">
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
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--color-pink))]">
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
                    <Icon size={20} />

                    <span className="text-[13px] font-medium tracking-wide text-muted-foreground">
                      {s.label}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 h-px w-full block shimmer-line" />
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
