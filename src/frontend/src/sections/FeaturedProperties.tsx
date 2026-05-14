import { motion } from "motion/react";
import { PropertyCard } from "../components/PropertyCard";
import { properties } from "../data/properties";
import type { Property } from "../types";

interface FeaturedPropertiesProps {
  onSelectProperty: (p: Property) => void;
}

export function FeaturedProperties({
  onSelectProperty,
}: FeaturedPropertiesProps) {
  return (
    <section
      id="properties"
      data-ocid="properties.section"
      className="py-24 md:py-32 bg-background"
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
          <p className="section-label mb-3">Portfolio</p>
          <h2 className="display-heading text-4xl md:text-5xl gold-accent-line">
            Featured Properties
          </h2>
          <p className="font-body text-sm text-muted-foreground mt-6 max-w-md leading-relaxed">
            Each property is individually curated for its design merit, location
            quality, and investment potential.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <PropertyCard
                property={p}
                onClick={onSelectProperty}
                index={i + 1}
              />
            </motion.div>
          ))}
        </div>

        {/* CTA below grid */}
        <motion.div
          className="mt-14 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <a
            href="tel:7572905655"
            data-ocid="properties.enquire_all_button"
            className="font-body text-xs uppercase tracking-[0.25em] px-8 py-4 border border-border text-foreground/70 hover:border-accent hover:text-accent transition-smooth inline-block"
          >
            Enquire About Any Property
          </a>
        </motion.div>
      </div>
    </section>
  );
}
