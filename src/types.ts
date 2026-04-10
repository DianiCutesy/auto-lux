export interface Car {
  id: string;
  year: number;
  make: string;
  model: string;
  trim: string;
  price: number;
  originalPrice?: number;
  mileage: number;
  fuelType: "Petrol" | "Diesel" | "Hybrid" | "Electric";
  transmission: "Automatic" | "Manual";
  bodyType: "Sedan" | "SUV" | "Truck" | "Coupe" | "Van" | "Electric" | "Hatchback";
  sellerType: "Dealer" | "Private";
  location: string;
  images: string[];
  isNewArrival?: boolean;
  isPriceReduced?: boolean;
  features: string[];
  specs: {
    engine: string;
    performance: string;
    driveType: string;
    dimensions: string;
  };
  seller: {
    name: string;
    rating: number;
    reviews: number;
    logo?: string;
  };
}

export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  quote: string;
}
