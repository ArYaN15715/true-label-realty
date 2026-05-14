import { motion } from "motion/react";

const PILLARS = [
  {
    num: "01",
    title: "Thoughtful Design",
    desc: "Each space reflects your vision — every corner planned with intention and elegance.",
  },
  {
    num: "02",
    title: "Transparent Execution",
    desc: "Clarity at every step — timelines, pricing, and progress delivered with full honesty.",
  },
  {
    num: "03",
    title: "Premium Craftsmanship",
    desc: "Uncompromising quality in every material, finish, and structural detail.",
  },
  {
    num: "04",
    title: "Client-Centric Experience",
    desc: "You are at the centre of every decision we make, from concept to handover.",
  },
];

export function WhyTrueLabel() {
  return (
    <section
      id="why-us"
      data-ocid="why_us.section"
      className="py-0 overflow-hidden"
      style={{ background: "oklch(0.93 0.02 72)" }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[640px]">
        {/* Left: cinematic image */}
        <div
          className="relative overflow-hidden order-2 lg:order-1"
          style={{ minHeight: "400px" }}
        >
          <motion.img
            src="/assets/generated/philosophy-architecture.dim_800x1000.jpg"
            alt="True Label architectural philosophy"
            className="w-full h-full object-cover"
            initial={{ scale: 1.06 }}
            whileInView={{ scale: 1.0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />
          {/* Subtle overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, rgba(239,233,223,0.15) 0%, transparent 60%)",
            }}
          />
        </div>

        {/* Right: philosophy text */}
        <div className="flex flex-col justify-center px-8 md:px-16 py-20 order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="section-label mb-4">Our Philosophy</p>
            <h2
              className="font-display text-4xl md:text-5xl font-light text-foreground leading-tight mb-4"
              style={{
                letterSpacing: "-0.02em",
                paddingBottom: "1rem",
                position: "relative",
              }}
            >
              Built on Trust.
              <br />
              Defined by Design.
              {/* Animated gold accent line */}
              <motion.span
                className="absolute bottom-0 left-0 h-0.5 block"
                style={{ background: "oklch(0.62 0.10 68)" }}
                initial={{ width: 0 }}
                whileInView={{ width: "3rem" }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.9,
                  delay: 0.3,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
              />
            </h2>
            <p className="font-body text-sm text-foreground/60 leading-relaxed mb-12 max-w-md">
              We are not a broker platform. We are curators of space —
              architects of the living experience.
            </p>

            {/* Pillars */}
            <div className="space-y-7">
              {PILLARS.map((pillar, i) => (
                <motion.div
                  key={pillar.num}
                  className="flex gap-6"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.55,
                    delay: 0.1 + i * 0.12,
                    ease: [0.25, 0.1, 0.25, 1],
                  }}
                >
                  <span
                    className="font-display text-2xl font-light shrink-0 leading-none pt-0.5"
                    style={{ color: "oklch(0.62 0.10 68)" }}
                  >
                    {pillar.num}
                  </span>
                  <div>
                    <h4 className="font-display text-base font-light text-foreground mb-1">
                      {pillar.title}
                    </h4>
                    <p className="font-body text-xs text-foreground/55 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
