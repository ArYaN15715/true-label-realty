import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef } from "react";

interface HeroSectionProps {
  onViewProperties: () => void;
}

export function HeroSection({ onViewProperties }: HeroSectionProps) {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  useEffect(() => {
    if (headlineRef.current) {
      headlineRef.current.classList.add("animate-fade-in");
    }
  }, []);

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
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(26,26,26,0.25) 0%, rgba(26,26,26,0.1) 30%, rgba(26,26,26,0.45) 65%, rgba(26,26,26,0.85) 100%)",
          }}
        />
        {/* Subtle noise texture overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E\")",
            opacity: 0.035,
            mixBlendMode: "overlay",
          }}
          aria-hidden="true"
        />
      </motion.div>

      {/* Content — anchored to bottom for cinematic poster feel */}
      <div className="relative z-10 w-full container mx-auto px-6 pb-16 md:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: [0.4, 0, 0.2, 1] }}
        >
          <p className="font-body text-xs uppercase tracking-[0.45em] text-background/55 mb-5">
            Indore &bull; Premium Real Estate &bull; Architecture
          </p>
          <h1
            ref={headlineRef}
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-light text-background leading-[1.04] mb-6"
            style={{ letterSpacing: "-0.025em" }}
          >
            Spaces Designed
            <br />
            <span style={{ color: "oklch(0.70 0.11 68)" }}>
              Beyond Expectations.
            </span>
          </h1>
          <p className="font-body text-base md:text-lg text-background/65 max-w-lg mb-10 leading-relaxed">
            Modern real estate and construction experiences crafted
            <br className="hidden md:block" /> with precision and purpose.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <button
              type="button"
              data-ocid="hero.explore_button"
              onClick={onViewProperties}
              className="font-body text-xs uppercase tracking-[0.25em] px-9 py-4 transition-smooth inline-flex items-center justify-center"
              style={{ background: "oklch(0.62 0.10 68)", color: "#F8F6F1" }}
            >
              Explore Projects
            </button>
            <a
              href="tel:7572905655"
              data-ocid="hero.consult_button"
              className="font-body text-xs uppercase tracking-[0.25em] px-9 py-4 border border-background/40 text-background/90 hover:border-background hover:bg-background/10 transition-smooth inline-flex items-center justify-center"
            >
              Book Consultation
            </a>
          </div>

          {/* Trust strip — staggered fade-in */}
          <div className="flex flex-wrap gap-6 sm:gap-10 pt-8 border-t border-background/20">
            {[
              { symbol: "★", text: "5.0 Client Experience" },
              { symbol: "⌂", text: "Curated Luxury Spaces" },
              { symbol: "◻", text: "Design + Construction Expertise" },
            ].map((item, ti) => (
              <motion.div
                key={item.text}
                className="flex items-center gap-2.5 text-background/60 font-body text-xs tracking-widest uppercase"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.0 + ti * 0.12 }}
              >
                <span
                  style={{ color: "oklch(0.70 0.11 68)" }}
                  className="text-base leading-none"
                >
                  {item.symbol}
                </span>
                <span>{item.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom scroll cue */}
      <motion.div
        className="absolute bottom-8 right-8 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
      >
        <span className="font-body text-[10px] uppercase tracking-[0.3em] text-background/40 rotate-90 origin-center">
          scroll
        </span>
      </motion.div>
    </section>
  );
}
