import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

interface HeroSectionProps {
  onViewProperties: () => void;
}

export function HeroSection({ onViewProperties }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      data-ocid="hero.section"
      className="relative min-h-screen flex items-end justify-center overflow-hidden"
    >
      {/* Cinematic parallax background */}
      <motion.div className="absolute inset-0 z-0" style={{ y: bgY }}>
        <img
          src="/assets/generated/hero-luxury-property.dim_1920x1080.jpg"
          alt="True Label Real Estate — Luxury Architecture"
          className="w-full h-full object-cover animate-zoom-slow scale-110"
        />
        {/* Dark gradient overlay — heavier at top and bottom for text legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(10,8,5,0.55) 0%, rgba(10,8,5,0.2) 35%, rgba(10,8,5,0.6) 65%, rgba(10,8,5,0.92) 100%)",
          }}
        />
        {/* Subtle film-grain */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E\")",
            opacity: 0.03,
            mixBlendMode: "overlay",
          }}
          aria-hidden="true"
        />
      </motion.div>

      {/* Hero content — anchored to bottom for cinematic poster feel */}
      <div className="relative z-10 w-full max-w-screen-xl mx-auto px-5 sm:px-8 lg:px-12 pb-14 sm:pb-20 md:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: [0.4, 0, 0.2, 1] }}
        >
          {/* Eyebrow tagline */}
          <p className="font-body text-[10px] sm:text-xs uppercase tracking-[0.4em] text-white/55 mb-4 sm:mb-6">
            Indore&nbsp;&bull;&nbsp;Premium Real
            Estate&nbsp;&bull;&nbsp;Architecture
          </p>

          {/* Headline */}
          <h1
            className="font-display font-light text-white leading-[1.06] mb-4 sm:mb-6"
            style={{
              letterSpacing: "-0.02em",
              fontSize: "clamp(2.1rem, 7vw, 5.5rem)",
            }}
          >
            Spaces Designed
            <br />
            <span style={{ color: "#B89A5D" }}>Beyond Expectations.</span>
          </h1>

          {/* Subheadline */}
          <p className="font-body text-sm sm:text-base md:text-lg text-white/70 max-w-sm sm:max-w-md md:max-w-lg mb-8 sm:mb-10 leading-relaxed">
            Modern real estate and construction experiences crafted with
            precision and purpose.
          </p>

          {/* CTAs */}
          <div className="flex flex-col xs:flex-row gap-3 sm:gap-4 mb-10 sm:mb-14">
            <button
              type="button"
              data-ocid="hero.explore_button"
              onClick={onViewProperties}
              className="font-body text-[11px] sm:text-xs uppercase tracking-[0.22em] px-8 sm:px-10 py-3.5 sm:py-4 transition-smooth inline-flex items-center justify-center w-full xs:w-auto"
              style={{ background: "#B89A5D", color: "#F8F6F1" }}
            >
              Explore Projects
            </button>
            <a
              href="tel:7572905655"
              data-ocid="hero.consult_button"
              className="font-body text-[11px] sm:text-xs uppercase tracking-[0.22em] px-8 sm:px-10 py-3.5 sm:py-4 border border-white/40 text-white hover:border-white/80 hover:bg-white/8 transition-smooth inline-flex items-center justify-center w-full xs:w-auto"
            >
              Book Consultation
            </a>
          </div>

          {/* Trust strip */}
          <div className="flex flex-wrap gap-x-6 gap-y-3 sm:gap-x-10 pt-6 sm:pt-8 border-t border-white/15">
            {[
              { symbol: "★", text: "5.0 Client Experience" },
              { symbol: "⌂", text: "Curated Luxury Spaces" },
              { symbol: "◻", text: "Design + Construction" },
            ].map((item, ti) => (
              <motion.div
                key={item.text}
                className="flex items-center gap-2 font-body text-[10px] sm:text-xs tracking-[0.2em] uppercase text-white/65"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.0 + ti * 0.12 }}
              >
                <span
                  style={{ color: "#B89A5D" }}
                  className="text-sm leading-none"
                >
                  {item.symbol}
                </span>
                <span className="text-white/75">{item.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-6 right-6 z-10 hidden sm:flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
      >
        <span className="font-body text-[9px] uppercase tracking-[0.35em] text-white/35 rotate-90 origin-center">
          scroll
        </span>
      </motion.div>
    </section>
  );
}
