import { Button } from "@/components/ui/button";
import {
  Bath,
  Bed,
  Check,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Maximize,
  Phone,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import type { Property } from "../types";

interface PropertyModalProps {
  property: Property | null;
  onClose: () => void;
}

const TAG_STYLES: Record<string, string> = {
  Featured: "bg-accent text-accent-foreground",
  Premium: "bg-foreground text-background",
  "New Launch": "bg-primary text-primary-foreground",
  "Under Construction": "bg-muted text-muted-foreground border border-border",
  "Ready to Move": "bg-secondary text-secondary-foreground",
};

export function PropertyModal({ property, onClose }: PropertyModalProps) {
  const [imgIndex, setImgIndex] = useState(0);

  useEffect(() => {
    setImgIndex(0);
  }, []); // reset on every new property open — property ref changes trigger parent re-mount

  const prev = () =>
    setImgIndex((i) => (i === 0 ? (property?.images.length ?? 1) - 1 : i - 1));
  const next = () =>
    setImgIndex((i) => (i === (property?.images.length ?? 1) - 1 ? 0 : i + 1));

  if (!property) return null;

  return (
    <AnimatePresence>
      {property && (
        <>
          {/* Backdrop */}
          <motion.div
            data-ocid="property_modal.backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-foreground/70 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            data-ocid="property_modal.dialog"
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            className="fixed inset-x-4 inset-y-4 md:inset-x-8 md:inset-y-8 lg:inset-x-20 lg:inset-y-10 z-50 bg-background overflow-y-auto"
          >
            {/* Close */}
            <button
              type="button"
              data-ocid="property_modal.close_button"
              className="absolute top-5 right-5 z-10 p-2 bg-background/90 backdrop-blur text-foreground/70 hover:text-foreground transition-smooth"
              onClick={onClose}
              aria-label="Close"
            >
              <X size={20} />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2 min-h-full">
              {/* Images */}
              <div className="relative aspect-[4/3] lg:aspect-auto lg:sticky lg:top-0 lg:h-screen overflow-hidden">
                <img
                  key={imgIndex}
                  src={property.images[imgIndex]}
                  alt={`${property.title} - view ${imgIndex + 1}`}
                  className="w-full h-full object-cover"
                />
                <div className="luxury-gradient-dark absolute inset-0" />

                {/* Nav arrows */}
                {property.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      data-ocid="property_modal.image_prev"
                      onClick={prev}
                      className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-background/60 backdrop-blur text-foreground hover:bg-background/90 transition-smooth"
                      aria-label="Previous image"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      data-ocid="property_modal.image_next"
                      onClick={next}
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-background/60 backdrop-blur text-foreground hover:bg-background/90 transition-smooth"
                      aria-label="Next image"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </>
                )}

                {/* Dots */}
                <div className="absolute bottom-5 left-0 right-0 flex justify-center gap-2">
                  {property.images.map((img, i) => (
                    <button
                      key={img}
                      type="button"
                      onClick={() => setImgIndex(i)}
                      className={`w-1.5 h-1.5 rounded-full transition-smooth ${
                        i === imgIndex ? "bg-accent" : "bg-background/50"
                      }`}
                      aria-label={`View image ${i + 1}`}
                    />
                  ))}
                </div>
              </div>

              {/* Details */}
              <div className="p-8 lg:p-12 overflow-y-auto">
                <div className="mb-6">
                  <span
                    className={`inline-block text-xs uppercase tracking-widest px-3 py-1 font-body mb-4 ${
                      TAG_STYLES[property.tag] ??
                      "bg-accent text-accent-foreground"
                    }`}
                  >
                    {property.tag}
                  </span>
                  <h2 className="font-display text-3xl md:text-4xl font-light text-foreground leading-tight mb-2">
                    {property.title}
                  </h2>
                  <p className="flex items-center gap-2 text-sm text-muted-foreground font-body tracking-wide">
                    <MapPin size={13} />
                    {property.location}, {property.area}
                  </p>
                </div>

                {/* Price + Stats */}
                <div className="flex flex-wrap items-center gap-6 mb-6 pb-6 border-b border-border">
                  <span
                    className="font-display text-4xl font-light"
                    style={{ color: "oklch(0.62 0.10 68)" }}
                  >
                    {property.priceDisplay}
                  </span>
                  <div className="flex gap-5 text-sm text-foreground/70 font-body">
                    <span className="flex items-center gap-1.5">
                      <Bed size={14} />
                      {property.beds} Beds
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Bath size={14} />
                      {property.baths} Baths
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Maximize size={14} />
                      {property.size.toLocaleString()} sq ft
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="font-body text-sm text-foreground/70 leading-relaxed mb-8">
                  {property.description}
                </p>

                {/* Features */}
                <div className="mb-8">
                  <h4 className="section-label mb-4">Features</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {property.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2 text-sm font-body text-foreground/70"
                      >
                        <Check
                          size={13}
                          className="mt-0.5 shrink-0"
                          style={{ color: "oklch(0.62 0.10 68)" }}
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Amenities */}
                <div className="mb-10">
                  <h4 className="section-label mb-4">Amenities</h4>
                  <div className="flex flex-wrap gap-2">
                    {property.amenities.map((a) => (
                      <span
                        key={a}
                        className="text-xs font-body border border-border text-foreground/60 px-3 py-1 tracking-wide"
                      >
                        {a}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    data-ocid="property_modal.enquire_button"
                    asChild
                    className="flex-1 font-body tracking-widest uppercase text-xs"
                  >
                    <a href="tel:7572905655">
                      <Phone size={14} className="mr-2" />
                      Enquire Now
                    </a>
                  </Button>
                  <Button
                    data-ocid="property_modal.whatsapp_button"
                    variant="outline"
                    asChild
                    className="flex-1 font-body tracking-widest uppercase text-xs border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-smooth"
                  >
                    <a
                      href={`https://wa.me/917572905655?text=${encodeURIComponent(`Hi, I am interested in ${property.title} at ${property.location}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      WhatsApp
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
