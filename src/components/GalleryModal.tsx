import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Camera, ChevronRight, Filter } from "lucide-react";
import { mockCars } from "../data/mockCars";
import { Link } from "react-router-dom";
import { cn } from "../lib/utils";

interface GalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  cars?: any[];
}

const categories = ["All", "SUV", "Sedan", "Truck", "Coupe", "Hatchback", "Electric"];

const GalleryModal = ({ isOpen, onClose, cars = mockCars }: GalleryModalProps) => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredCars = activeCategory === "All" 
    ? cars 
    : activeCategory === "Electric"
      ? cars.filter(car => car.fuelType === "Electric")
      : cars.filter(car => car.bodyType === activeCategory);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-6xl max-h-[90vh] bg-white rounded-[32px] shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="p-6 md:p-8 border-b border-border flex items-center justify-between bg-white sticky top-0 z-10">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-xl">
                  <Camera className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-text-primary">Vehicle Gallery</h2>
                  <p className="text-sm text-text-secondary">Explore our premium collection by category</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-surface flex items-center justify-center hover:bg-border transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Categories */}
            <div className="px-6 md:px-8 py-4 bg-surface/50 border-b border-border overflow-x-auto custom-scrollbar flex gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "px-6 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap",
                    activeCategory === cat
                      ? "bg-primary text-white shadow-lg shadow-primary/20"
                      : "bg-white border border-border text-text-secondary hover:border-primary hover:text-primary"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCars.map((car, idx) => (
                  <motion.div
                    key={car.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-surface border border-border"
                  >
                    <img
                      src={car.images[0]}
                      alt={car.model}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                      <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        <h3 className="text-white font-bold text-lg mb-1">
                          {car.year} {car.make} {car.model}
                        </h3>
                        <p className="text-white/80 text-sm mb-4">{car.trim}</p>
                        <Link
                          to={`/inventory/${car.id}`}
                          onClick={onClose}
                          className="inline-flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-primary-dark transition-colors"
                        >
                          View Details <ChevronRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider text-text-primary shadow-sm">
                      {car.bodyType}
                    </div>
                  </motion.div>
                ))}
              </div>
              
              {filteredCars.length === 0 && (
                <div className="py-20 text-center">
                  <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
                    <Filter className="w-8 h-8 text-text-secondary" />
                  </div>
                  <h3 className="text-xl font-bold text-text-primary mb-2">No vehicles found</h3>
                  <p className="text-text-secondary">Try selecting a different category</p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-border bg-surface/30 flex items-center justify-between">
              <p className="text-sm text-text-secondary">
                Showing <span className="font-bold text-text-primary">{filteredCars.length}</span> vehicles
              </p>
              <Link
                to="/inventory"
                onClick={onClose}
                className="text-primary font-bold text-sm hover:underline flex items-center gap-1"
              >
                View Full Inventory <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default GalleryModal;
