import { Instagram, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";

export function LocationMap() {
  return (
    <section
      id="location"
      data-ocid="location.section"
      className="py-24 md:py-32 overflow-hidden"
      style={{ background: "oklch(0.93 0.02 72)" }}
    >
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          className="mb-14 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <p
            className="font-body text-xs uppercase tracking-[0.35em] mb-3"
            style={{ color: "oklch(0.62 0.10 68)" }}
          >
            Location
          </p>
          <h2
            className="font-display text-4xl md:text-5xl font-light text-foreground leading-tight"
            style={{ letterSpacing: "-0.02em" }}
          >
            Find Us
          </h2>
          {/* Gold accent line */}
          <motion.div
            className="h-px mx-auto mt-5"
            style={{ background: "oklch(0.62 0.10 68)" }}
            initial={{ width: 0 }}
            whileInView={{ width: "3rem" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{
              duration: 0.8,
              delay: 0.3,
              ease: [0.25, 0.1, 0.25, 1],
            }}
          />
          <p
            className="font-body text-sm mt-4"
            style={{ color: "oklch(0.45 0.01 0)" }}
          >
            True Label Real Estate, Indore
          </p>
        </motion.div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-stretch">
          {/* Left: Contact info */}
          <motion.div
            className="lg:col-span-2 flex flex-col justify-center gap-8 py-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {/* Brand label */}
            <div>
              <p
                className="font-body text-xs uppercase tracking-[0.3em] mb-1"
                style={{ color: "oklch(0.62 0.10 68)" }}
              >
                Our Office
              </p>
              <h3
                className="font-display text-2xl font-light text-foreground"
                style={{ letterSpacing: "-0.01em" }}
              >
                True Label Real Estate
              </h3>
              <p
                className="font-body text-sm mt-1"
                style={{ color: "oklch(0.45 0.01 0)" }}
              >
                Indore, Madhya Pradesh, India
              </p>
            </div>

            {/* Divider */}
            <div
              className="w-10 h-px"
              style={{ background: "oklch(0.62 0.10 68 / 0.4)" }}
              aria-hidden="true"
            />

            {/* Contact items */}
            <div className="space-y-6">
              <a
                href="tel:7572905655"
                data-ocid="location.phone_link"
                className="flex items-center gap-4 group transition-smooth"
              >
                <div
                  className="w-10 h-10 flex items-center justify-center shrink-0 transition-smooth group-hover:scale-110"
                  style={{
                    border: "1px solid oklch(0.62 0.10 68 / 0.4)",
                    color: "oklch(0.62 0.10 68)",
                  }}
                >
                  <Phone size={15} />
                </div>
                <div>
                  <p
                    className="font-body text-[10px] uppercase tracking-[0.25em] mb-0.5"
                    style={{ color: "oklch(0.55 0.01 0)" }}
                  >
                    Call Us
                  </p>
                  <p
                    className="font-display text-base font-light text-foreground group-hover:text-accent transition-smooth"
                    style={{ color: "oklch(0.20 0.01 0)" }}
                  >
                    +91 75729 05655
                  </p>
                </div>
              </a>

              <a
                href="https://www.instagram.com/truelabelrealestate"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="location.instagram_link"
                className="flex items-center gap-4 group transition-smooth"
              >
                <div
                  className="w-10 h-10 flex items-center justify-center shrink-0 transition-smooth group-hover:scale-110"
                  style={{
                    border: "1px solid oklch(0.62 0.10 68 / 0.4)",
                    color: "oklch(0.62 0.10 68)",
                  }}
                >
                  <Instagram size={15} />
                </div>
                <div>
                  <p
                    className="font-body text-[10px] uppercase tracking-[0.25em] mb-0.5"
                    style={{ color: "oklch(0.55 0.01 0)" }}
                  >
                    Instagram
                  </p>
                  <p
                    className="font-display text-base font-light"
                    style={{ color: "oklch(0.20 0.01 0)" }}
                  >
                    @truelabelrealestate
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div
                  className="w-10 h-10 flex items-center justify-center shrink-0"
                  style={{
                    border: "1px solid oklch(0.62 0.10 68 / 0.4)",
                    color: "oklch(0.62 0.10 68)",
                  }}
                >
                  <MapPin size={15} />
                </div>
                <div>
                  <p
                    className="font-body text-[10px] uppercase tracking-[0.25em] mb-0.5"
                    style={{ color: "oklch(0.55 0.01 0)" }}
                  >
                    City
                  </p>
                  <p
                    className="font-display text-base font-light"
                    style={{ color: "oklch(0.20 0.01 0)" }}
                  >
                    Indore, Madhya Pradesh
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Map */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{
              duration: 0.9,
              ease: [0.25, 0.1, 0.25, 1],
              delay: 0.1,
            }}
          >
            <div
              className="overflow-hidden w-full"
              style={{
                border: "1px solid oklch(0.62 0.10 68 / 0.35)",
                boxShadow:
                  "0 8px 48px rgba(184, 154, 93, 0.12), 0 2px 16px rgba(26,26,26,0.06)",
              }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117929.2462773655!2d75.7849543!3d22.7195687!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fcad1b410ddb%3A0x96ec4da356240f4!2sIndore%2C+Madhya+Pradesh!5e0!3m2!1sen!2sin!4v1715000000000"
                width="100%"
                height="400"
                style={{ border: 0, display: "block" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="True Label Real Estate — Indore Location"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
