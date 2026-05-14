export interface Property {
  id: string;
  title: string;
  type: "Villa" | "Penthouse" | "Apartment" | "Duplex" | "Plot";
  location: string;
  area: string;
  price: number;
  priceDisplay: string;
  size: number;
  beds: number;
  baths: number;
  description: string;
  features: string[];
  amenities: string[];
  images: string[];
  tag:
    | "Featured"
    | "New Launch"
    | "Premium"
    | "Under Construction"
    | "Ready to Move";
}

export interface Testimonial {
  id: string;
  name: string;
  designation: string;
  review: string;
  rating: number;
  avatar?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}
