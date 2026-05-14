import { motion } from "motion/react";

const STEPS = [
  {
    step: 1,
    title: "Consultation",
    desc: "We listen deeply to understand your vision, lifestyle, and investment objectives.",
  },
  {
    step: 2,
    title: "Planning & Curation",
    desc: "Our experts curate the finest options and develop a precise architectural brief.",
  },
  {
    step: 3,
    title: "Design & Development",
    desc: "Every detail is refined — from architecture to interiors, finishes and form.",
  },
  {
    step: 4,
    title: "Final Delivery",
    desc: "Seamless handover of a space that exceeds your every expectation.",
  },
];

export function ProcessTimeline() {
  return (
    <section
      id="process"
      data-ocid="process.section"
      className="py-24 md:py-32 bg-background"
    >
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label mb-3">How We Work</p>
          <h2 className="display-heading text-4xl md:text-5xl">
            A Process Built Around You
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Animated horizontal connecting line (desktop) */}
          <motion.div
            className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-px origin-left"
            style={{
              background:
                "linear-gradient(to right, oklch(0.62 0.10 68), oklch(0.86 0.02 68), oklch(0.62 0.10 68))",
            }}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
              duration: 1.1,
              ease: [0.25, 0.1, 0.25, 1],
              delay: 0.2,
            }}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {STEPS.map((s, i) => (
              <motion.div
                key={s.step}
                data-ocid={`process.step.${s.step}`}
                className="flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.14,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
              >
                {/* Gold circle — spring scale-in */}
                <motion.div
                  className="relative z-10 w-16 h-16 flex items-center justify-center mb-6 font-display text-lg font-light bg-background"
                  style={{
                    border: "1.5px solid oklch(0.62 0.10 68)",
                    color: "oklch(0.62 0.10 68)",
                    boxShadow: "0 0 0 6px oklch(0.97 0.01 80)",
                  }}
                  initial={{ scale: 0.6, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    type: "spring",
                    stiffness: 220,
                    damping: 20,
                    delay: 0.1 + i * 0.14,
                  }}
                >
                  {String(s.step).padStart(2, "0")}
                </motion.div>
                <h4 className="font-display text-lg font-light text-foreground mb-2">
                  {s.title}
                </h4>
                <p className="font-body text-xs text-foreground/55 leading-relaxed">
                  {s.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
