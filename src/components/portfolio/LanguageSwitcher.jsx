import { useI18n } from "@/lib/i18n";

export default function LanguageSwitcher() {
  const { lang, setLang } = useI18n();

  const options = [
    { code: "en", label: "U.S.A" },
    { code: "pt", label: "BRAZIL" },
  ];

  // Removeu-se a tipagem ": string" para rodar em JavaScript puro
  const getActiveStyles = (code) => {
    if (code === "pt") {
      return "bg-gradient-to-br from-green-600 to-green-800 text-yellow-300 border border-yellow-500/40 shadow-[0_0_12px_rgba(34,197,94,0.3)]";
    }
    return "bg-gradient-to-br from-red-600 to-red-800 text-white border border-white/30 shadow-[0_0_12px_rgba(239,68,68,0.3)]";
  };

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
                ? getActiveStyles(opt.code)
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
