import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bath, Bed, MapPin, Maximize } from "lucide-react";
import type { Property } from "../types";

interface PropertyCardProps {
  property: Property;
  onClick: (property: Property) => void;
  index: number;
}

const TAG_STYLES: Record<string, string> = {
  Featured: "bg-accent text-accent-foreground",
  Premium: "bg-foreground text-background",
  "New Launch": "bg-primary text-primary-foreground",
  "Under Construction": "bg-muted text-muted-foreground",
  "Ready to Move": "bg-secondary text-secondary-foreground",
};

export function PropertyCard({ property, onClick, index }: PropertyCardProps) {
  return (
    <button
      type="button"
      data-ocid={`properties.card.${index}`}
      className="property-card group cursor-pointer text-left w-full block bg-transparent border-0 p-0"
      onClick={() => onClick(property)}
      aria-label={`View details for ${property.title}`}
    >
      {/* Image */}
      <div className="card-image relative overflow-hidden aspect-[4/3]">
        <img
          src={property.images[0]}
          alt={property.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="luxury-gradient-dark absolute inset-0" />
        {/* Tag */}
        <span
          className={`absolute top-4 left-4 text-xs uppercase tracking-widest px-3 py-1 font-body ${
            TAG_STYLES[property.tag] ?? "bg-accent text-accent-foreground"
          }`}
        >
          {property.tag}
        </span>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-display text-xl font-light text-foreground leading-snug">
            {property.title}
          </h3>
          <Badge
            variant="outline"
            className="shrink-0 text-xs font-body tracking-wider border-border"
          >
            {property.type}
          </Badge>
        </div>

        <p className="flex items-center gap-1.5 text-xs text-muted-foreground font-body tracking-wide mb-4">
          <MapPin size={11} />
          {property.location}, {property.area}
        </p>

        <div className="flex items-center gap-4 text-sm text-foreground/70 mb-5 font-body">
          <span className="flex items-center gap-1.5">
            <Bed size={13} />
            {property.beds} Beds
          </span>
          <span className="flex items-center gap-1.5">
            <Bath size={13} />
            {property.baths} Baths
          </span>
          <span className="flex items-center gap-1.5">
            <Maximize size={13} />
            {property.size.toLocaleString()} sq ft
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span
            className="font-display text-2xl font-light"
            style={{ color: "oklch(0.62 0.10 68)" }}
          >
            {property.priceDisplay}
          </span>
          <Button
            data-ocid={`properties.view_details_button.${index}`}
            variant="outline"
            size="sm"
            className="font-body text-xs tracking-widest uppercase border-border hover:border-accent hover:text-accent transition-smooth"
            onClick={(e) => {
              e.stopPropagation();
              onClick(property);
            }}
          >
            View Details
          </Button>
        </div>
      </div>
    </button>
  );
}
