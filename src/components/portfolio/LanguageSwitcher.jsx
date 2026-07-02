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
            className={`relative rounded-full px-3 py-1 text-xs font-semibold tracking-wide transition-all duration-300 ${active
                ? opt.code === "pt"
                  ? "bg-gradient-to-br from-green-600/30 via-green-700/20 to-yellow-500/20 backdrop-blur-md text-white border border-green-400/40 shadow-[0_0_15px_rgba(34,197,94,0.25)]"
                  : "bg-gradient-to-br from-red-600/30 via-purple-700/10 to-blue-600/30 backdrop-blur-md text-white border border-red-400/40 shadow-[0_0_15px_rgba(239,68,68,0.25)]"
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
