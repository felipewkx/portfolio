import { useI18n } from "@/lib/i18n";

export default function LanguageSwitcher() {
  const { lang, setLang } = useI18n();

  const options = [
    { code: "en", label: "U.S.A" },
    { code: "pt", label: "BRAZIL" },
  ];

  return (
    <div
      className="glass-panel inline-flex items-center gap-0.5 rounded-full p-0.5"
      role="group"
      aria-label="Language selector"
    >
      {options.map((opt) => {
        const active = lang === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => setLang(opt.code)}
            aria-pressed={active}
            className={`relative rounded-full px-3 py-1 text-xs font-semibold tracking-wide transition-all duration-300 ${
              active
                ? opt.code === "pt"
                  ? "bg-gradient-to-br from-[hsl(var(--color-language-pt-start))] via-[hsl(var(--color-language-pt-middle))] to-[hsl(var(--color-language-pt-end))] backdrop-blur-md text-white border border-[hsl(var(--color-language-pt-border))] shadow-[0_0_15px_var(--color-language-pt-shadow)]"
                  : "bg-gradient-to-br from-[hsl(var(--color-language-en-start))] via-[hsl(var(--color-language-en-middle))] to-[hsl(var(--color-language-en-end))] backdrop-blur-md text-white border border-[hsl(var(--color-language-en-border))] shadow-[0_0_15px_var(--color-language-en-shadow)]"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
