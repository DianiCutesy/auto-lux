import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, MapPin, DollarSign, ChevronRight, Star, ShieldCheck, Zap, Clock } from "lucide-react";
import { mockCars, mockTestimonials } from "../data/mockCars";
import CarCard from "../components/CarCard";
import CountUp from "../components/CountUp";
import { cn } from "../lib/utils";
import { motion } from "motion/react";

const Home = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useState({
    keyword: "",
    location: "",
    priceRange: "",
  });

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (searchParams.keyword) params.append("q", searchParams.keyword);
    if (searchParams.location) params.append("location", searchParams.location);
    if (searchParams.priceRange) params.append("price", searchParams.priceRange);
    
    navigate(`/inventory?${params.toString()}`);
  };
  const carTypes = [
    { label: "Sedan", icon: "🚗" },
    { label: "SUV", icon: "🚙" },
    { label: "Truck", icon: "🛻" },
    { label: "Coupe", icon: "🏎️" },
    { label: "Electric", icon: "⚡" },
    { label: "Van", icon: "🚐" },
  ];

  return (
    <div className="flex flex-col">
      {/* 2.1 HERO SECTION */}
      <section className="relative h-[650px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=2000"
            alt="Hero Car"
            className="w-full h-full object-cover brightness-[0.6]"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight leading-tight">
              Affordable used cars, trucks & SUVs in Little Rock
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-2xl mx-auto font-medium">
              Welcome to Autolux Market. Your trusted partner for quality pre-owned vehicles.
            </p>

            {/* Search Bar */}
            <div className="bg-white p-2 rounded-2xl md:rounded-full shadow-2xl flex flex-col md:flex-row items-center gap-2">
              <div className="flex-1 w-full flex items-center px-6 gap-3 border-b md:border-b-0 md:border-r border-border py-3 md:py-0">
                <Search className="w-5 h-5 text-text-secondary" />
                <input
                  type="text"
                  placeholder="Year, Make, or Model"
                  value={searchParams.keyword}
                  onChange={(e) => setSearchParams({ ...searchParams, keyword: e.target.value })}
                  className="w-full bg-transparent border-none focus:ring-0 text-text-primary placeholder:text-text-secondary font-medium"
                />
              </div>
              <button
                onClick={handleSearch}
                className="w-full md:w-auto bg-primary hover:bg-primary-dark text-white px-12 py-4 rounded-xl md:rounded-full font-bold transition-all shadow-lg shadow-primary/20 text-lg"
              >
                Browse Inventory
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2.2 QUICK ACTIONS */}
      <section className="py-12 bg-white border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Link to="/sell" className="flex items-center gap-6 p-6 rounded-3xl bg-surface hover:bg-border transition-all group">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm group-hover:bg-primary group-hover:text-white transition-all">
                <DollarSign className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Trade-In Value</h3>
                <p className="text-sm text-text-secondary">Get an instant offer for your car</p>
              </div>
            </Link>
            <Link to="/financing" className="flex items-center gap-6 p-6 rounded-3xl bg-surface hover:bg-border transition-all group">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm group-hover:bg-primary group-hover:text-white transition-all">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Get Pre-Approved</h3>
                <p className="text-sm text-text-secondary">Fast & secure credit application</p>
              </div>
            </Link>
            <Link to="/inventory" className="flex items-center gap-6 p-6 rounded-3xl bg-surface hover:bg-border transition-all group">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm group-hover:bg-primary group-hover:text-white transition-all">
                <Zap className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-bold text-lg">New Arrivals</h3>
                <p className="text-sm text-text-secondary">Check out our latest inventory</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 2.3 FEATURED VEHICLES */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-6">
            <div className="text-center md:text-left">
              <h2 className="text-4xl font-bold text-text-primary mb-4">Featured Inventory</h2>
              <p className="text-text-secondary text-lg">Hand-picked quality vehicles ready for a new home.</p>
            </div>
            <Link
              to="/inventory"
              className="bg-surface text-text-primary px-8 py-4 rounded-xl font-bold hover:bg-border transition-all flex items-center gap-2"
            >
              View All Inventory <ChevronRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {mockCars.slice(0, 4).map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </div>
      </section>

      {/* 2.4 BROWSE BY STYLE */}
      <section className="py-24 bg-surface">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-text-primary mb-4">Browse By Style</h2>
            <p className="text-text-secondary text-lg">Find the perfect vehicle that fits your lifestyle.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {carTypes.map((type) => (
              <Link
                key={type.label}
                to={`/inventory?type=${type.label}`}
                className="bg-white p-10 rounded-[32px] border border-border flex flex-col items-center gap-6 hover:border-primary hover:shadow-xl transition-all group"
              >
                <span className="text-5xl group-hover:scale-110 transition-transform duration-300">{type.icon}</span>
                <span className="font-bold text-text-primary text-lg">{type.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2.5 WELCOME SECTION */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=1000"
                  alt="Dealership"
                  className="rounded-[40px] shadow-2xl"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-8 -right-8 bg-primary text-white p-10 rounded-[32px] shadow-xl hidden md:block">
                  <div className="text-4xl font-bold mb-1">
                    <CountUp to={35} duration={2} formatter={(v) => `${Math.floor(v)}+`} />
                  </div>
                  <div className="text-sm font-medium opacity-80 uppercase tracking-wider">Years Experience</div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-4xl font-bold mb-8 leading-tight">Welcome to Autolux Market</h2>
              <p className="text-text-secondary text-lg mb-6 leading-relaxed">
                We offer the best mix of used cars, pickup trucks and 4-wheel drive SUVs around! And you can rest easy knowing that we thoroughly vet all our vehicles before they even hit the showroom floor.
              </p>
              <p className="text-text-secondary text-lg mb-10 leading-relaxed">
                No bad accidents, structural or flood damage, just reliable and affordable vehicles with clean titles in tow. Visit Arkansas' #1 pre-owned car dealership today.
              </p>
              <div className="flex flex-wrap gap-6">
                <Link to="/about" className="bg-primary text-white px-10 py-5 rounded-xl font-bold hover:bg-primary-dark transition-all shadow-lg shadow-primary/20">
                  Learn More About Us
                </Link>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-surface rounded-full flex items-center justify-center">
                    <Star className="w-6 h-6 text-yellow-400 fill-current" />
                  </div>
                  <div>
                    <div className="font-bold">
                      <CountUp to={4.8} duration={2} formatter={(v) => v.toFixed(1)} /> / 5.0
                    </div>
                    <div className="text-sm text-text-secondary">Customer Rating</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2.5 TESTIMONIALS */}
      <section className="py-20 bg-surface">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-text-primary mb-16 text-center">What Our Customers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {mockTestimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-white p-8 rounded-2xl border border-border">
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        "w-5 h-5 fill-current",
                        i < testimonial.rating ? "text-yellow-400" : "text-gray-200"
                      )}
                    />
                  ))}
                </div>
                <p className="text-text-primary italic mb-8 leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <span className="font-bold text-text-primary">{testimonial.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2.6 SELL YOUR CAR CTA BANNER */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="bg-primary rounded-3xl p-12 md:p-20 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full -ml-32 -mb-32 blur-3xl" />
            
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-extrabold mb-6">
                Selling your car? Get a free valuation today.
              </h2>
              <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
                Join thousands of sellers who found the best price for their vehicles on our marketplace.
              </p>
              <Link
                to="/sell"
                className="inline-flex items-center gap-3 bg-white text-primary px-10 py-5 rounded-full font-extrabold text-lg hover:scale-105 transition-transform shadow-xl"
              >
                <Clock className="w-6 h-6" />
                Get My Car's Value
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
