import React, { useState, useMemo } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Search, Filter, ChevronDown, X, SlidersHorizontal, Camera } from "lucide-react";
import { Car } from "../types";
import CarCard from "../components/CarCard";
import GalleryModal from "../components/GalleryModal";
import { cn } from "../lib/utils";
import { motion, AnimatePresence } from "motion/react";
import CountUp from "../components/CountUp";

const Inventory = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [isGalleryModalOpen, setIsGalleryModalOpen] = useState(false);
  const [sortBy, setSortBy] = useState("Best Match");
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 9;

  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter states
  const query = searchParams.get("q")?.toLowerCase() || "";
  const locationParam = searchParams.get("location")?.toLowerCase() || "";
  const priceParam = searchParams.get("price") || "";
  const typeParam = searchParams.get("type") || "";
  const makeParam = searchParams.get("make") || "";
  const fuelParam = searchParams.get("fuel") || "";

  React.useEffect(() => {
    const fetchCars = async () => {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams();
        if (query) queryParams.set("q", query);
        if (locationParam) queryParams.set("location", locationParam);
        if (typeParam) queryParams.set("type", typeParam);
        if (makeParam) queryParams.set("make", makeParam);
        
        let min_price, max_price;
        if (priceParam) {
          [min_price, max_price] = priceParam.split("-");
          if (min_price) queryParams.set("min_price", min_price);
          if (max_price) queryParams.set("max_price", max_price);
        }

        const res = await fetch(`/api/cars?${queryParams.toString()}`);
        if (!res.ok) throw new Error("Failed to fetch cars");
        const data = await res.json();
        setCars(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCars();
  }, [query, locationParam, priceParam, typeParam, makeParam]);

  const filteredCars = useMemo(() => {
    let filtered = [...cars];
    
    if (fuelParam) {
      filtered = filtered.filter(c => c.fuelType === fuelParam);
    }

    // Apply sorting
    return filtered.sort((a, b) => {
      switch (sortBy) {
        case "Price: Low to High":
          return a.price - b.price;
        case "Price: High to Low":
          return b.price - a.price;
        case "Newest First":
          return b.year - a.year;
        case "Mileage: Low to High":
          return a.mileage - b.mileage;
        default:
          return 0; // Best Match
      }
    });
  }, [cars, fuelParam, sortBy]);

  // Pagination logic
  const totalPages = Math.ceil(filteredCars.length / ITEMS_PER_PAGE);
  const paginatedCars = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredCars.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredCars, currentPage]);

  // Reset to page 1 when filters change
  React.useEffect(() => {
    setCurrentPage(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [query, locationParam, priceParam, typeParam, makeParam, fuelParam, sortBy]);

  const handleFilterChange = (key: string, value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  const clearFilters = () => {
    setSearchParams({});
    setSortBy("Best Match");
  };

  const makes = ["Nissan", "Tesla", "Ford", "Porsche", "Toyota", "Honda", "BMW", "Mercedes"];
  const bodyTypes = ["Sedan", "SUV", "Truck", "Coupe", "Van", "Electric"];
  const fuelTypes = ["Petrol", "Diesel", "Hybrid", "Electric"];

  return (
    <div className="bg-surface min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Breadcrumb & Header */}
        <div className="mb-8">
          <nav className="flex items-center gap-2 text-sm text-text-secondary mb-4">
            <Link to="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <span className="text-text-primary font-medium">Inventory</span>
          </nav>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-text-primary tracking-tight">All Inventory</h1>
              <p className="text-text-secondary font-medium mt-1">
                Showing {Math.min((currentPage - 1) * ITEMS_PER_PAGE + 1, filteredCars.length)}–{Math.min(currentPage * ITEMS_PER_PAGE, filteredCars.length)} of {filteredCars.length} cars
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsGalleryModalOpen(true)}
                className="flex items-center gap-2 bg-white border border-border px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-primary hover:text-white hover:border-primary transition-all shadow-sm group"
              >
                <Camera className="w-4 h-4 group-hover:scale-110 transition-transform" /> Gallery View
              </button>
              <div className="relative hidden md:block">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-white border border-border rounded-xl px-4 py-2.5 pr-10 text-sm font-medium focus:outline-none focus:border-primary cursor-pointer"
                >
                  <option>Best Match</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Newest First</option>
                  <option>Mileage: Low to High</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary pointer-events-none" />
              </div>
              <button
                onClick={() => setIsFilterDrawerOpen(true)}
                className="lg:hidden flex items-center gap-2 bg-white border border-border px-4 py-2.5 rounded-xl text-sm font-bold"
              >
                <Filter className="w-4 h-4" /> Filter
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar Filters (Desktop) */}
          <aside className="hidden lg:block w-72 shrink-0 space-y-8">
            <div className="bg-white rounded-2xl border border-border p-6 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-lg">Filters</h3>
                <button 
                  onClick={clearFilters}
                  className="text-xs text-primary font-bold hover:underline"
                >
                  Clear All
                </button>
              </div>

              <div className="space-y-6">
                {/* Keyword Search */}
                <div>
                  <label className="block text-sm font-bold mb-2">Keyword</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                    <input
                      type="text"
                      placeholder="Search..."
                      value={query}
                      onChange={(e) => handleFilterChange("q", e.target.value)}
                      className="w-full bg-surface border border-border rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <label className="block text-sm font-bold mb-3">Price Range</label>
                  <div className="flex items-center gap-2 mb-4">
                    <input
                      type="number"
                      placeholder="Min"
                      value={priceParam.split("-")[0] || ""}
                      onChange={(e) => handleFilterChange("price", `${e.target.value}-${priceParam.split("-")[1] || ""}`)}
                      className="w-full bg-surface border border-border rounded-lg px-3 py-2 text-sm"
                    />
                    <span className="text-text-secondary">-</span>
                    <input
                      type="number"
                      placeholder="Max"
                      value={priceParam.split("-")[1] || ""}
                      onChange={(e) => handleFilterChange("price", `${priceParam.split("-")[0] || ""}-${e.target.value}`)}
                      className="w-full bg-surface border border-border rounded-lg px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                {/* Make */}
                <div>
                  <label className="block text-sm font-bold mb-3">Make</label>
                  <div className="space-y-2 max-h-40 overflow-y-auto pr-2 custom-scrollbar">
                    {makes.map((make) => (
                      <label key={make} className="flex items-center gap-2 cursor-pointer group">
                        <input 
                          type="checkbox" 
                          checked={makeParam === make}
                          onChange={() => handleFilterChange("make", makeParam === make ? "" : make)}
                          className="w-4 h-4 rounded border-border text-primary focus:ring-primary" 
                        />
                        <span className={cn(
                          "text-sm transition-colors",
                          makeParam === make ? "text-primary font-bold" : "text-text-secondary group-hover:text-text-primary"
                        )}>
                          {make}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Body Type */}
                <div>
                  <label className="block text-sm font-bold mb-3">Body Type</label>
                  <div className="grid grid-cols-2 gap-2">
                    {bodyTypes.map((type) => (
                      <button
                        key={type}
                        onClick={() => handleFilterChange("type", typeParam === type ? "" : type)}
                        className={cn(
                          "text-xs font-medium py-2 px-3 rounded-lg border transition-all",
                          typeParam === type 
                            ? "bg-primary text-white border-primary" 
                            : "border-border hover:border-primary hover:text-primary"
                        )}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Fuel Type */}
                <div>
                  <label className="block text-sm font-bold mb-3">Fuel Type</label>
                  <div className="space-y-2">
                    {fuelTypes.map((fuel) => (
                      <label key={fuel} className="flex items-center gap-2 cursor-pointer group">
                        <input 
                          type="radio" 
                          name="fuel" 
                          checked={fuelParam === fuel}
                          onChange={() => handleFilterChange("fuel", fuel)}
                          className="w-4 h-4 border-border text-primary focus:ring-primary" 
                        />
                        <span className={cn(
                          "text-sm transition-colors",
                          fuelParam === fuel ? "text-primary font-bold" : "text-text-secondary group-hover:text-text-primary"
                        )}>
                          {fuel}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {paginatedCars.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {paginatedCars.map((car) => (
                  <CarCard key={car.id} car={car} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-12 text-center border border-border">
                <div className="w-20 h-20 bg-surface rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search className="w-10 h-10 text-text-secondary" />
                </div>
                <h3 className="text-xl font-bold mb-2">No cars match your search</h3>
                <p className="text-text-secondary mb-8">Try adjusting your filters or search terms to find what you're looking for.</p>
                <button
                  onClick={clearFilters}
                  className="bg-primary text-white px-8 py-3 rounded-xl font-bold"
                >
                  Clear All Filters
                </button>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-12 flex items-center justify-center gap-2">
                <button 
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  className="w-10 h-10 rounded-lg border border-border flex items-center justify-center hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed" 
                  disabled={currentPage === 1}
                >
                  <ChevronDown className="w-5 h-5 rotate-90" />
                </button>
                {[...Array(totalPages)].map((_, i) => (
                  <button
                    key={i + 1}
                    onClick={() => setCurrentPage(i + 1)}
                    className={cn(
                      "w-10 h-10 rounded-lg font-bold transition-all",
                      currentPage === i + 1 
                        ? "bg-primary text-white shadow-lg shadow-primary/20 scale-110" 
                        : "border border-border hover:bg-white text-text-secondary"
                    )}
                  >
                    {i + 1}
                  </button>
                ))}
                <button 
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  className="w-10 h-10 rounded-lg border border-border flex items-center justify-center hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={currentPage === totalPages}
                >
                  <ChevronDown className="w-5 h-5 -rotate-90" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {isFilterDrawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFilterDrawerOpen(false)}
              className="fixed inset-0 bg-black/50 z-[60] lg:hidden"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 h-[80vh] bg-white z-[70] lg:hidden rounded-t-[32px] overflow-hidden flex flex-col"
            >
              <div className="p-6 border-b border-border flex items-center justify-between">
                <h3 className="text-xl font-bold">Filters</h3>
                <button onClick={() => setIsFilterDrawerOpen(false)} className="p-2">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-6 space-y-8">
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold mb-3">Price Range</label>
                    <div className="flex items-center gap-4">
                      <input 
                        type="number" 
                        placeholder="Min" 
                        value={priceParam.split("-")[0] || ""}
                        onChange={(e) => handleFilterChange("price", `${e.target.value}-${priceParam.split("-")[1] || ""}`)}
                        className="w-full bg-surface border border-border rounded-xl px-4 py-3" 
                      />
                      <input 
                        type="number" 
                        placeholder="Max" 
                        value={priceParam.split("-")[1] || ""}
                        onChange={(e) => handleFilterChange("price", `${priceParam.split("-")[0] || ""}-${e.target.value}`)}
                        className="w-full bg-surface border border-border rounded-xl px-4 py-3" 
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-3">Make</label>
                    <div className="grid grid-cols-2 gap-3">
                      {makes.map((make) => (
                        <button 
                          key={make} 
                          onClick={() => handleFilterChange("make", makeParam === make ? "" : make)}
                          className={cn(
                            "py-3 px-4 rounded-xl border text-sm font-medium text-left transition-all",
                            makeParam === make ? "bg-primary text-white border-primary" : "border-border"
                          )}
                        >
                          {make}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-3">Body Type</label>
                    <div className="grid grid-cols-2 gap-3">
                      {bodyTypes.map((type) => (
                        <button 
                          key={type} 
                          onClick={() => handleFilterChange("type", typeParam === type ? "" : type)}
                          className={cn(
                            "py-3 px-4 rounded-xl border text-sm font-medium text-left transition-all",
                            typeParam === type ? "bg-primary text-white border-primary" : "border-border"
                          )}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-6 border-t border-border flex gap-4">
                <button 
                  onClick={clearFilters}
                  className="flex-1 border border-border py-4 rounded-xl font-bold"
                >
                  Clear All
                </button>
                <button 
                  onClick={() => setIsFilterDrawerOpen(false)}
                  className="flex-1 bg-primary text-white py-4 rounded-xl font-bold"
                >
                  Show Results
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <GalleryModal isOpen={isGalleryModalOpen} onClose={() => setIsGalleryModalOpen(false)} cars={filteredCars} />
    </div>
  );
};

export default Inventory;
