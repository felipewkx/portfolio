import { useI18n } from "@/lib/i18n";

export default function LanguageSwitcher() {
  const { lang, setLang } = useI18n();

  const options = [
    { code: "en", label: "EN" },
    { code: "pt", label: "BR" },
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
                ? "bg-gradient-to-br from-[hsl(42_75%_60%)] to-[hsl(36_60%_48%)] text-white shadow-[0_2px_10px_hsl(38_64%_52%/0.4)]"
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
