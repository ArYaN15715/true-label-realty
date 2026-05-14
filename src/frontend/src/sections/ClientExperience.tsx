import { motion } from "motion/react";
import { testimonials } from "../data/testimonials";

export function ClientExperience() {
  return (
    <section
      data-ocid="testimonials.section"
      className="py-24 md:py-32 relative overflow-hidden"
      style={{ background: "oklch(0.93 0.02 72)" }}
    >
      {/* Subtle background gradient accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(184,154,93,0.06) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label mb-3">Client Stories</p>
          <h2 className="display-heading text-4xl md:text-5xl gold-accent-line">
            Words from Our Clients
          </h2>
        </motion.div>

        {/* Testimonial cards with glassmorphism */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              data-ocid={`testimonials.card.${i + 1}`}
              className="flex flex-col p-7 backdrop-blur-md"
              style={{
                background: "rgba(248, 246, 241, 0.72)",
                border: "1px solid rgba(184, 154, 93, 0.22)",
                boxShadow: "0 4px 32px rgba(184, 154, 93, 0.08)",
              }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.1,
                ease: [0.25, 0.1, 0.25, 1],
              }}
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, si) => (
                  <span
                    key={`star-${t.id}-${si}`}
                    className="text-sm"
                    style={{ color: "oklch(0.62 0.10 68)" }}
                  >
                    ★
                  </span>
                ))}
              </div>

              {/* Large opening quote */}
              <p
                className="font-display text-5xl font-light leading-none mb-2 -mt-1"
                style={{ color: "oklch(0.62 0.10 68)" }}
                aria-hidden="true"
              >
                &ldquo;
              </p>

              <p className="font-body text-sm text-foreground/65 leading-relaxed mb-6 flex-1">
                {t.review}
              </p>

              <div className="border-t border-border pt-5">
                <p className="font-display text-sm font-light text-foreground">
                  {t.name}
                </p>
                <p className="font-body text-xs text-muted-foreground tracking-wide mt-0.5">
                  {t.designation}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
