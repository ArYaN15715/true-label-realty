import { Calendar, Phone } from "lucide-react";
import { motion } from "motion/react";

export function CTASection() {
  return (
    <section
      id="contact"
      data-ocid="cta.section"
      className="relative py-32 overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.07 0.01 30) 0%, oklch(0.14 0.03 55) 100%)",
      }}
    >
      {/* Decorative gold lines */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, oklch(0.62 0.10 68 / 0.4), transparent)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, oklch(0.62 0.10 68 / 0.4), transparent)",
        }}
        aria-hidden="true"
      />

      {/* Animated decorative arcs — child element avoids loop/whileInView conflict */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        aria-hidden="true"
      >
        <motion.div
          className="w-[600px] h-[600px] rounded-full"
          style={{ border: "1px solid oklch(0.62 0.10 68 / 0.08)" }}
          animate={{ rotate: 360 }}
          transition={{
            duration: 60,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
      </div>
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        aria-hidden="true"
      >
        <motion.div
          className="w-[900px] h-[900px] rounded-full"
          style={{ border: "1px solid oklch(0.62 0.10 68 / 0.04)" }}
          animate={{ rotate: -360 }}
          transition={{
            duration: 90,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
      </div>
      {/* Floating gold geometric accent */}
      <div
        className="absolute right-16 top-12 pointer-events-none hidden lg:block"
        aria-hidden="true"
      >
        <motion.div
          className="w-48 h-48 rounded-full"
          style={{ border: "1px solid oklch(0.62 0.10 68 / 0.18)" }}
          animate={{ y: [0, -14, 0] }}
          transition={{
            duration: 7,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
        >
          <p
            className="font-body text-xs uppercase tracking-[0.4em] mb-5"
            style={{ color: "oklch(0.62 0.10 68)" }}
          >
            Ready to Begin
          </p>

          <h2
            className="font-display text-4xl md:text-6xl font-light text-background leading-tight mb-5"
            style={{ letterSpacing: "-0.02em" }}
          >
            Ready to Build or Find
            <br />
            <span style={{ color: "oklch(0.70 0.11 68)" }}>
              Your Ideal Space?
            </span>
          </h2>

          <p
            className="font-body text-sm max-w-md mx-auto leading-relaxed mb-12"
            style={{ color: "oklch(0.55 0.01 0)" }}
          >
            Experience a more refined approach to real estate and construction.
            Let us guide you from vision to reality.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="tel:7572905655"
              data-ocid="cta.call_button"
              className="font-body text-xs uppercase tracking-[0.25em] px-9 py-4 inline-flex items-center justify-center gap-3 transition-smooth relative overflow-hidden group"
              style={{ background: "oklch(0.62 0.10 68)", color: "#F8F6F1" }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Shimmer */}
              <span
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.18) 50%, transparent 65%)",
                }}
              />
              <Phone size={14} />
              Call Now: 7572905655
            </motion.a>
            <motion.a
              href="https://wa.me/917572905655?text=Hi%2C+I%27m+interested+in+a+consultation+with+True+Label+Real+Estate."
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="cta.consult_button"
              className="font-body text-xs uppercase tracking-[0.25em] px-9 py-4 border inline-flex items-center justify-center gap-3 transition-smooth relative overflow-hidden group"
              style={{
                borderColor: "oklch(0.62 0.10 68 / 0.5)",
                color: "oklch(0.62 0.10 68)",
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Shimmer */}
              <span
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(105deg, transparent 35%, rgba(184,154,93,0.12) 50%, transparent 65%)",
                }}
              />
              <Calendar size={14} />
              Schedule Consultation
            </motion.a>
          </div>

          {/* Divider + social */}
          <div className="mt-16 pt-8 border-t border-background/10 flex flex-col sm:flex-row items-center justify-center gap-6">
            <a
              href="https://www.instagram.com/truelabelrealestate"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="cta.instagram_button"
              className="font-body text-xs uppercase tracking-[0.3em] transition-smooth"
              style={{ color: "oklch(0.45 0.01 0)" }}
            >
              @truelabelrealestate
            </a>
            <span
              className="hidden sm:block w-px h-4"
              style={{ background: "oklch(0.30 0.01 0)" }}
              aria-hidden="true"
            />
            <span
              className="font-body text-xs"
              style={{ color: "oklch(0.35 0.01 0)" }}
            >
              Indore, Madhya Pradesh
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
