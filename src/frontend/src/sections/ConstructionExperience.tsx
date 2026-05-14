import { Building2, Key, Layers, PenTool } from "lucide-react";
import { motion } from "motion/react";

const SERVICES = [
  {
    num: "01",
    icon: PenTool,
    title: "Architecture Planning",
    desc: "From conceptual sketches to detailed construction drawings — every line carries intention. Our architecture team blends functionality with aesthetic clarity.",
  },
  {
    num: "02",
    icon: Layers,
    title: "Construction Management",
    desc: "Full project oversight from groundbreaking to final handover. We manage contractors, timelines, and quality checkpoints with absolute precision.",
  },
  {
    num: "03",
    icon: Building2,
    title: "Luxury Development",
    desc: "Premium finishes, international materials, and design standards that rival the world's finest residences — built right here in Indore.",
  },
  {
    num: "04",
    icon: Key,
    title: "Turnkey Solutions",
    desc: "We hand you the keys to a fully furnished, move-in-ready space. One team, one vision, zero compromise on quality.",
  },
];

export function ConstructionExperience() {
  return (
    <section
      id="construction"
      data-ocid="construction.section"
      className="py-24 md:py-32"
      style={{ background: "oklch(0.11 0.01 30)" }}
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
          <p
            className="font-body text-xs uppercase tracking-[0.35em] mb-3"
            style={{ color: "oklch(0.62 0.10 68)" }}
          >
            Construction Services
          </p>
          <h2
            className="font-display text-4xl md:text-5xl font-light text-background leading-tight"
            style={{ letterSpacing: "-0.02em" }}
          >
            End-to-End Construction
            <br />
            Excellence
          </h2>
        </motion.div>

        {/* Service cards in 2x2 grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 gap-px"
          style={{ background: "oklch(0.25 0.02 60)" }}
        >
          {SERVICES.map((svc, i) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={svc.num}
                data-ocid={`construction.service.${i + 1}`}
                className="group relative overflow-hidden p-10 md:p-12 transition-smooth"
                style={{ background: "oklch(0.11 0.01 30)" }}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.15,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
              >
                {/* Large background number */}
                <span
                  className="absolute top-4 right-6 font-display text-7xl font-light select-none"
                  style={{ color: "#ffffff", opacity: 0.13 }}
                  aria-hidden="true"
                >
                  {svc.num}
                </span>

                {/* Gold left border on hover */}
                <div
                  className="absolute left-0 top-0 bottom-0 w-0.5 opacity-0 group-hover:opacity-100 transition-smooth"
                  style={{ background: "oklch(0.62 0.10 68)" }}
                />

                <Icon
                  size={24}
                  className="mb-6 transition-smooth"
                  style={{ color: "oklch(0.62 0.10 68)" }}
                />
                <h4 className="font-display text-xl font-light text-background mb-3">
                  {svc.title}
                </h4>
                <p
                  className="font-body text-sm leading-relaxed"
                  style={{ color: "oklch(0.58 0.01 0)" }}
                >
                  {svc.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom call */}
        <motion.div
          className="text-center mt-14"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <a
            href="tel:7572905655"
            data-ocid="construction.cta_button"
            className="font-body text-xs uppercase tracking-[0.25em] px-8 py-4 inline-flex items-center gap-3 transition-smooth border"
            style={{
              borderColor: "oklch(0.62 0.10 68)",
              color: "oklch(0.62 0.10 68)",
            }}
          >
            Discuss Your Project
          </a>
        </motion.div>
      </div>
    </section>
  );
}
