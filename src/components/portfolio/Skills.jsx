import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const disciplines = [
  {
    id: "ai",
    title: "Programming",
    summary:
      "Future-proof technology engineered for maximum speed and infinite scale.",
    tags: ["React", "Next.js", "JavaScript", "Node.js", "APIs"],
  },
  {
    id: "systems",
    title: "Interactive Design",
    summary:
      "Bringing film-grade motion and striking aesthetics together to shape captivating digital experiences.",
    tags: ["Motion", "Video", "Editing", "Storytelling", "Visual Design"],
  },
  {
    id: "design",
    title: "AI-Driven",
    summary:
      "AI-powered engineering built to transform raw concepts into market-ready software.",
    tags: ["Neural Networks", "LLMs", "Automation", "AI Models", "Database"],
  },
  {
    id: "audiovisual",
    title: "Unlimited Curiosity",
    summary: "A creative eye for every detail!",
    tags: [
      "Writing",
      "Exploration",
      "Creativity",
      "Innovation",
      "Artistic Direction",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="expertise"
      className="mx-auto max-w-4xl px-4 py-24 sm:px-6 sm:py-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="text-center"
      >
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[hsl(var(--color-pink))]">
          Skills & Expertise
        </span>
        <h2 className="mt-4 text-balance font-heading text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          Professional Summary
        </h2>
        <p className="mt-4 text-muted-foreground">
          I work globally as an audiovisual producer, multimedia manager, and programmer. My focus is using artificial intelligence to build engaging projects. I specialize in front-end development and UX/UI design to turn ideas into easy-to-use digital products. Backed by my studies in audiovisual production, AI, and systems development, I blend creative design with technical skill to deliver smart, complete solutions.
        </p>
      </motion.div>

      <div className="mt-12 flex flex-col gap-4">
        {disciplines.map((d, i) => {
          return (
            <motion.details
              key={d.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              className="card-fade-in resume-item glass-panel group overflow-hidden rounded-3xl transition-all duration-300 hover:gold-glow"
            >
              <summary className="flex items-center justify-between gap-4 px-6 py-5 sm:px-8">
                <div className="flex items-center gap-4">
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[hsl(var(--color-gold-start))] to-[hsl(var(--color-gold-end))]
 font-heading text-sm font-bold text-white"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-heading text-xl font-semibold leading-tight">
                      {d.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{d.summary}</p>
                  </div>
                </div>
                <ChevronDown
                  size={20}
                  className="resume-chevron shrink-0 text-[hsl(var(--color-pink)/0.5)] transition-transform duration-300"
                />
              </summary>
              <div className="px-6 pb-6 pl-[4.75rem] sm:px-8 sm:pl-[5.25rem]">
                <div className="mb-4 h-px shimmer-line" />
                <p className="text-pretty leading-relaxed text-muted-foreground"></p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {d.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border-[var(--color-tag-border)] bg-[var(--color-tag-background)] px-3 py-1 text-xs font-medium text-[var(--color-tag-text)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.details>
          );
        })}
      </div>
    </section>
  );
}
