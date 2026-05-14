import { Instagram, Menu, Phone, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Properties", href: "#properties" },
  { label: "Architecture", href: "#construction" },
  { label: "About", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        data-ocid="navbar"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-background/95 backdrop-blur-md border-b border-border py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto flex items-center justify-between px-6">
          <button
            data-ocid="navbar.logo_link"
            type="button"
            onClick={() => scrollTo("#hero")}
            className="flex flex-col items-start leading-none transition-smooth"
          >
            <span
              className="font-display text-lg font-light tracking-[0.25em] uppercase"
              style={{ color: "oklch(0.62 0.10 68)" }}
            >
              True Label
            </span>
            <span className="font-body text-[0.55rem] tracking-[0.35em] uppercase text-foreground/50">
              Real Estate
            </span>
          </button>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                data-ocid={`navbar.${link.label.toLowerCase()}_link`}
                type="button"
                onClick={() => scrollTo(link.href)}
                className="relative font-body text-sm tracking-[0.12em] uppercase transition-smooth gold-line-hover pb-1 text-foreground/75 hover:text-foreground"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://www.instagram.com/truelabelrealestate"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="navbar.instagram_link"
              className="text-muted-foreground hover:text-accent transition-smooth"
              aria-label="Instagram"
            >
              <Instagram size={16} />
            </a>
            <a
              href="tel:7572905655"
              data-ocid="navbar.phone_link"
              className="flex items-center gap-2 text-sm font-body tracking-wide text-foreground/80 hover:text-accent transition-smooth"
            >
              <Phone size={14} />
              <span>7572905655</span>
            </a>
          </div>

          <button
            type="button"
            data-ocid="navbar.menu_toggle"
            className="md:hidden text-foreground/80 hover:text-accent transition-smooth"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            data-ocid="navbar.mobile_menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed top-0 left-0 right-0 bottom-0 z-40 bg-background/98 backdrop-blur-xl flex flex-col items-center justify-center gap-8"
          >
            {navLinks.map((link, i) => (
              <motion.button
                key={link.href}
                type="button"
                data-ocid={`navbar.mobile_${link.label.toLowerCase()}_link`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                onClick={() => scrollTo(link.href)}
                className="font-display text-2xl font-light tracking-[0.2em] uppercase text-foreground hover:text-accent transition-smooth"
              >
                {link.label}
              </motion.button>
            ))}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex items-center gap-6 mt-4"
            >
              <a
                href="tel:7572905655"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-smooth"
              >
                <Phone size={14} />
                <span>7572905655</span>
              </a>
              <a
                href="https://www.instagram.com/truelabelrealestate"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-accent transition-smooth"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
