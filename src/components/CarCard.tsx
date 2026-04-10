import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, Eye, Fuel, Gauge, Settings, MapPin, ChevronLeft, ChevronRight, Image as ImageIcon, X } from "lucide-react";
import { Car } from "../types";
import { cn } from "../lib/utils";
import { motion, AnimatePresence } from "motion/react";
import CountUp from "./CountUp";

interface CarCardProps {
  car: Car;
  className?: string;
}

const CarCard: React.FC<CarCardProps> = ({ car, className }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isSaved, setIsSaved] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);

  const formattedPrice = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(car.price);

  const formattedOriginalPrice = car.originalPrice
    ? new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
      }).format(car.originalPrice)
    : null;

  const estMonthly = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(car.price / 60); // Simple estimate

  const toggleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsSaved(!isSaved);
  };

  const nextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % car.images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + car.images.length) % car.images.length);
  };

  return (
    <>
      <motion.div
        whileHover={{ y: -5 }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={cn(
          "group bg-white rounded-2xl border border-border overflow-hidden hover:shadow-xl transition-all duration-300",
          className
        )}
      >
        {/* Image Section */}
        <div className="relative aspect-video-car overflow-hidden bg-surface">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentImageIndex}
              initial={{ opacity: 0 }}
              animate={{ 
                opacity: 1,
                scale: isHovered ? 1.05 : 1
              }}
              exit={{ opacity: 0 }}
              transition={{ 
                opacity: { duration: 0.3 },
                scale: { duration: 0.4, ease: "easeOut" }
              }}
              src={car.images[currentImageIndex]}
              alt={`${car.year} ${car.make} ${car.model}`}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </AnimatePresence>
          
          {/* Navigation Arrows */}
          {isHovered && car.images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 bg-white/80 backdrop-blur-sm rounded-full text-text-primary hover:bg-white transition-all shadow-sm z-10"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-white/80 backdrop-blur-sm rounded-full text-text-primary hover:bg-white transition-all shadow-sm z-10"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}

          {/* Image Dots */}
          {car.images.length > 1 && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
              {car.images.map((_, idx) => (
                <div
                  key={idx}
                  className={cn(
                    "w-1.5 h-1.5 rounded-full transition-all",
                    idx === currentImageIndex ? "bg-white w-3" : "bg-white/50"
                  )}
                />
              ))}
            </div>
          )}

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
            {car.isNewArrival && (
              <span className="bg-primary text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider shadow-sm">
                New Arrival
              </span>
            )}
            {car.isPriceReduced && (
              <span className="bg-green-600 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider shadow-sm">
                Price Reduced
              </span>
            )}
          </div>

          {/* Save & Gallery Buttons */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
            <button 
              onClick={toggleSave}
              className={cn(
                "p-2 bg-white/80 backdrop-blur-sm rounded-full transition-all shadow-sm",
                isSaved ? "text-red-500 bg-white" : "text-text-primary hover:text-red-500 hover:bg-white"
              )}
            >
              <Heart className={cn("w-4 h-4", isSaved && "fill-current")} />
            </button>
            <button 
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsGalleryOpen(true);
              }}
              className="p-2 bg-white/80 backdrop-blur-sm rounded-full text-text-primary hover:text-primary hover:bg-white transition-colors shadow-sm"
            >
              <ImageIcon className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-5">
          <div className="mb-4">
            <h3 className="text-lg font-bold text-text-primary line-clamp-1">
              {car.year} {car.make} {car.model}
            </h3>
            <p className="text-sm text-text-secondary line-clamp-1">{car.trim}</p>
          </div>

          <div className="flex items-end justify-between mb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-primary">{formattedPrice}</span>
                {formattedOriginalPrice && (
                  <span className="text-sm text-text-secondary line-through">
                    {formattedOriginalPrice}
                  </span>
                )}
              </div>
              <p className="text-xs text-text-secondary">Est. {estMonthly}/mo</p>
            </div>
            <div className="text-right">
              <span className={cn(
                "text-[10px] font-bold px-2 py-0.5 rounded-md uppercase",
                car.sellerType === "Dealer" ? "bg-blue-50 text-blue-600 border border-blue-100" : "bg-gray-50 text-gray-600 border border-gray-100"
              )}>
                {car.sellerType}
              </span>
            </div>
          </div>

          {/* Specs Row */}
          <div className="grid grid-cols-3 gap-2 py-4 border-t border-border mb-4">
            <div className="flex flex-col items-center gap-1">
              <Gauge className="w-4 h-4 text-text-secondary" />
              <span className="text-[10px] font-medium text-text-secondary uppercase tracking-tight">
                <CountUp to={car.mileage} duration={1.5} /> mi
              </span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Fuel className="w-4 h-4 text-text-secondary" />
              <span className="text-[10px] font-medium text-text-secondary uppercase tracking-tight">
                {car.fuelType}
              </span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Settings className="w-4 h-4 text-text-secondary" />
              <span className="text-[10px] font-medium text-text-secondary uppercase tracking-tight">
                {car.transmission}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-1 text-xs text-text-secondary">
              <MapPin className="w-3 h-3" />
              <span>{car.location}</span>
            </div>
            <Link
              to={`/inventory/${car.id}`}
              className="flex items-center gap-2 bg-surface text-text-primary px-4 py-2 rounded-lg text-sm font-bold hover:bg-primary hover:text-white transition-all group/btn"
            >
              <Eye className="w-4 h-4" />
              Details
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Gallery Modal */}
      <AnimatePresence>
        {isGalleryOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-10"
          >
            <button
              onClick={() => setIsGalleryOpen(false)}
              className="absolute top-6 right-6 text-white hover:text-primary transition-colors p-2"
            >
              <X className="w-8 h-8" />
            </button>

            <div className="w-full max-w-6xl relative">
              <div className="aspect-video rounded-2xl overflow-hidden bg-black">
                <img
                  src={car.images[currentImageIndex]}
                  alt="Gallery"
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Modal Navigation */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-all"
              >
                <ChevronLeft className="w-8 h-8" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-all"
              >
                <ChevronRight className="w-8 h-8" />
              </button>

              {/* Thumbnails */}
              <div className="mt-6 flex justify-center gap-2 overflow-x-auto pb-2 custom-scrollbar">
                {car.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={cn(
                      "w-20 h-14 rounded-lg overflow-hidden border-2 transition-all shrink-0",
                      idx === currentImageIndex ? "border-primary scale-110" : "border-transparent opacity-50 hover:opacity-100"
                    )}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default CarCard;
