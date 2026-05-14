import { Separator } from "@/components/ui/separator";
import { Instagram, MapPin, Phone } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer data-ocid="footer" className="bg-foreground text-background">
      <div
        className="h-px w-full"
        style={{ background: "oklch(0.62 0.10 68)" }}
      />
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="mb-4">
              <span
                className="block font-display text-2xl font-light tracking-[0.2em] uppercase mb-1"
                style={{ color: "oklch(0.62 0.10 68)" }}
              >
                True Label
              </span>
              <span className="font-body text-xs tracking-[0.3em] uppercase text-background/50">
                Real Estate
              </span>
            </div>
            <p className="font-body text-sm text-background/60 leading-relaxed max-w-xs">
              Curated Spaces for Modern Living. Luxury real estate and
              construction experiences designed with clarity, aesthetics, and
              trust.
            </p>
          </div>

          <div>
            <h4 className="font-body text-xs uppercase tracking-[0.3em] text-background/40 mb-5">
              Explore
            </h4>
            <nav className="flex flex-col gap-3">
              {[
                { label: "Properties", href: "#properties" },
                { label: "Architecture", href: "#construction" },
                { label: "Our Process", href: "#process" },
                { label: "About Us", href: "#why-us" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <button
                  key={link.href}
                  type="button"
                  data-ocid={`footer.${link.label.toLowerCase().replace(" ", "_")}_link`}
                  onClick={() => scrollTo(link.href)}
                  className="font-body text-sm text-background/70 hover:text-background transition-smooth text-left tracking-wide"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="font-body text-xs uppercase tracking-[0.3em] text-background/40 mb-5">
              Get in Touch
            </h4>
            <div className="flex flex-col gap-4">
              <a
                href="tel:7572905655"
                data-ocid="footer.phone_link"
                className="flex items-center gap-3 text-sm text-background/70 hover:text-background transition-smooth"
              >
                <Phone size={14} style={{ color: "oklch(0.62 0.10 68)" }} />
                <span>7572905655</span>
              </a>
              <a
                href="https://www.instagram.com/truelabelrealestate"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="footer.instagram_link"
                className="flex items-center gap-3 text-sm text-background/70 hover:text-background transition-smooth"
              >
                <Instagram size={14} style={{ color: "oklch(0.62 0.10 68)" }} />
                <span>@truelabelrealestate</span>
              </a>
              <div className="flex items-start gap-3 text-sm text-background/60">
                <MapPin
                  size={14}
                  className="mt-0.5 shrink-0"
                  style={{ color: "oklch(0.62 0.10 68)" }}
                />
                <span>Indore, Madhya Pradesh, India</span>
              </div>
            </div>
          </div>
        </div>

        <Separator className="bg-background/10 mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-background/40 font-body tracking-wide">
          <span>
            &#169; {year} True Label Real Estate. All rights reserved.
          </span>
          <span>
            Built with love using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-background/70 transition-smooth"
            >
              caffeine.ai
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
