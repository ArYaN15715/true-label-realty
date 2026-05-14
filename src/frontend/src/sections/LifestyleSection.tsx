import { motion } from "motion/react";

export function LifestyleSection() {
  return (
    <section
      id="lifestyle"
      data-ocid="lifestyle.section"
      className="relative py-40 md:py-56 overflow-hidden"
    >
      {/* Cinematic background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/lifestyle-luxury-pool.dim_1920x900.jpg"
          alt="Luxury lifestyle — True Label"
          className="w-full h-full object-cover animate-zoom-slow"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(26,26,26,0.65) 0%, rgba(26,26,26,0.5) 50%, rgba(26,26,26,0.72) 100%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.0, ease: [0.4, 0, 0.2, 1] }}
        >
          {/* Decorative gold rule */}
          <div
            className="w-12 h-px mx-auto mb-8"
            style={{ background: "oklch(0.62 0.10 68)" }}
            aria-hidden="true"
          />

          <h2
            className="font-display text-4xl sm:text-5xl md:text-6xl font-light leading-tight mb-7"
            style={{ letterSpacing: "-0.02em", color: "#ffffff" }}
          >
            More Than Real Estate.
            <br />
            <span style={{ color: "oklch(0.78 0.12 68)" }}>
              A Reflection of Lifestyle.
            </span>
          </h2>

          <p
            className="font-body text-base max-w-xl mx-auto leading-relaxed"
            style={{ color: "rgba(255,255,255,0.72)" }}
          >
            We create spaces that inspire, comfort, and elevate the way you
            live.
            <br className="hidden md:block" />
            Every corner, a statement. Every detail, a choice.
          </p>

          {/* Decorative bottom rule */}
          <div
            className="w-12 h-px mx-auto mt-10"
            style={{ background: "oklch(0.62 0.10 68)" }}
            aria-hidden="true"
          />
        </motion.div>
      </div>
    </section>
  );
}
