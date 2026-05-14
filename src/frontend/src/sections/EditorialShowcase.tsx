import { motion } from "motion/react";

const CATEGORIES = [
  {
    label: "Residential Projects",
    subtitle: "Thoughtfully planned luxury homes",
    image: "/assets/generated/editorial-residential.dim_900x1200.jpg",
    span: "lg:col-span-2",
  },
  {
    label: "Luxury Homes",
    subtitle: "Exclusive villas & penthouses",
    image: "/assets/generated/editorial-luxury-home.dim_900x1200.jpg",
    span: "lg:col-span-1",
  },
  {
    label: "Construction Services",
    subtitle: "End-to-end build excellence",
    image: "/assets/generated/editorial-construction.dim_900x1200.jpg",
    span: "lg:col-span-1",
  },
  {
    label: "Investment Spaces",
    subtitle: "Prime returns, prime locations",
    image: "/assets/generated/editorial-investment.dim_900x1200.jpg",
    span: "lg:col-span-2",
  },
];

export function EditorialShowcase() {
  return (
    <section
      id="expertise"
      data-ocid="expertise.section"
      className="py-24 md:py-32"
      style={{ background: "oklch(0.93 0.02 72)" }}
    >
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label mb-3">Our Expertise</p>
          <h2 className="display-heading text-4xl md:text-5xl gold-accent-line">
            Crafted Across Every Domain
          </h2>
        </motion.div>

        {/* Editorial asymmetric grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.label}
              data-ocid={`expertise.card.${idx + 1}`}
              className={`relative overflow-hidden group cursor-pointer ${cat.span}`}
              style={{ aspectRatio: idx === 0 || idx === 3 ? "16/9" : "3/4" }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.7,
                delay: idx * 0.15,
                ease: [0.25, 0.1, 0.25, 1],
              }}
            >
              {/* Background image */}
              <img
                src={cat.image}
                alt={cat.label}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Dark gradient overlay + shimmer sweep on hover */}
              <div
                className="absolute inset-0 transition-opacity duration-500"
                style={{
                  background:
                    "linear-gradient(to top, rgba(26,26,26,0.88) 0%, rgba(26,26,26,0.4) 50%, rgba(26,26,26,0.1) 100%)",
                }}
              />
              {/* Gold shimmer sweep */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(105deg, transparent 30%, rgba(184,154,93,0.10) 50%, transparent 70%)",
                  backgroundSize: "200% 100%",
                }}
              />

              {/* Gold accent line on hover */}
              <div
                className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500"
                style={{ background: "oklch(0.62 0.10 68)" }}
              />

              {/* Text content */}
              <div className="absolute bottom-0 left-0 p-6 md:p-8">
                <p
                  className="font-body text-[10px] uppercase tracking-[0.35em] mb-2"
                  style={{ color: "oklch(0.70 0.11 68)" }}
                >
                  {cat.label}
                </p>
                <h3 className="font-display text-xl md:text-2xl font-light text-background leading-snug">
                  {cat.subtitle}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
