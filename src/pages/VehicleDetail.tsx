import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { 
  Heart, Share2, Printer, MapPin, Star, Phone, Mail, 
  ChevronLeft, ChevronRight, Check, Info, Shield, 
  Zap, Settings, Fuel, Gauge, Calendar, Camera
} from "lucide-react";
import { Car } from "../types";
import CarCard from "../components/CarCard";
import GalleryModal from "../components/GalleryModal";
import ContactModal from "../components/ContactModal";
import { cn } from "../lib/utils";
import { motion, AnimatePresence } from "motion/react";
import CountUp from "../components/CountUp";

const VehicleDetail = () => {
  const { id } = useParams();
  const [car, setCar] = useState<Car | null>(null);
  const [relatedCars, setRelatedCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState("Overview");
  const [isSaved, setIsSaved] = useState(false);
  const [isStickyBarVisible, setIsStickyBarVisible] = useState(false);
  const [isGalleryModalOpen, setIsGalleryModalOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  useEffect(() => {
    const fetchCarAndRelated = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/cars/${id}`);
        if (res.ok) {
          const data = await res.json();
          setCar(data);
        }
        
        const relatedRes = await fetch(`/api/cars?limit=4`);
        if (relatedRes.ok) {
          const relatedData = await relatedRes.json();
          setRelatedCars(relatedData.filter((c: Car) => c.id !== id));
        }
      } catch (err) {
        console.error("Error fetching car detail:", err);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchCarAndRelated();
  }, [id]);

  useEffect(() => {
    const handleScroll = () => {
      setIsStickyBarVisible(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Loading Vehicle...</h1>
      </div>
    );
  }

  if (!car) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Vehicle not found</h1>
        <Link to="/inventory" className="text-primary font-bold">Back to Inventory</Link>
      </div>
    );
  }

  const [isContactSubmitted, setIsContactSubmitted] = useState(false);

  const toggleSave = () => {
    setIsSaved(!isSaved);
  };

  const formattedPrice = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(car.price);

  const estMonthly = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(car.price / 60);

  const tabs = ["Overview", "Gallery", "Features", "Specifications", "Seller Info"];

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Breadcrumb */}
      <div className="bg-surface py-4">
        <div className="container mx-auto px-4">
          <nav className="flex items-center gap-2 text-sm text-text-secondary">
            <Link to="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link to="/inventory" className="hover:text-primary">Inventory</Link>
            <span>/</span>
            <span className="text-text-primary font-medium">{car.year} {car.make} {car.model}</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Gallery */}
            <div className="lg:col-span-7">
              <div className="relative aspect-video-car rounded-3xl overflow-hidden mb-4 bg-surface">
                <img
                  src={car.images[activeImage]}
                  alt={car.model}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <button
                  onClick={() => setActiveImage((prev) => (prev > 0 ? prev - 1 : car.images.length - 1))}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-lg"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={() => setActiveImage((prev) => (prev < car.images.length - 1 ? prev + 1 : 0))}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-lg"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
                <button
                  onClick={() => setIsGalleryModalOpen(true)}
                  className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-xl text-xs font-bold shadow-lg flex items-center gap-2 hover:bg-white transition-colors"
                >
                  <Camera className="w-4 h-4 text-primary" /> View Full Gallery
                </button>
              </div>
              <div className="flex gap-4 overflow-x-auto pb-2 custom-scrollbar">
                {car.images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveImage(index)}
                    className={cn(
                      "relative shrink-0 w-24 md:w-32 aspect-video rounded-xl overflow-hidden border-2 transition-all",
                      activeImage === index ? "border-primary" : "border-transparent opacity-60 hover:opacity-100"
                    )}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right Column: Info */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  In Stock
                </span>
                <span className="text-text-secondary text-sm">VIN: JN1CF0BB6PM705384</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-text-primary mb-2">
                {car.year} {car.make} {car.model}
              </h1>
              <p className="text-xl text-text-secondary mb-6">{car.trim}</p>

              <div className="flex items-end gap-4 mb-8">
                <span className="text-4xl font-bold text-primary">{formattedPrice}</span>
                <span className="text-lg text-text-secondary mb-1">Est. {estMonthly}/mo</span>
              </div>

              {/* Quick Specs Pills */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                {[
                  { icon: Gauge, label: "Mileage", value: <><CountUp to={car.mileage} duration={1.5} /> mi</> },
                  { icon: Settings, label: "Trans.", value: car.transmission },
                  { icon: Fuel, label: "Fuel", value: car.fuelType },
                  { icon: Zap, label: "Engine", value: car.specs.performance },
                ].map((spec, i) => (
                  <div key={i} className="bg-surface p-3 rounded-2xl flex flex-col items-center text-center gap-1">
                    <spec.icon className="w-5 h-5 text-primary" />
                    <span className="text-[10px] uppercase font-bold text-text-secondary tracking-wider">{spec.label}</span>
                    <span className="text-xs font-bold text-text-primary">{spec.value}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-4 mb-8">
                <button 
                  onClick={() => setIsContactModalOpen(true)}
                  className="w-full bg-primary hover:bg-primary-dark text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-primary/20 transition-all"
                >
                  Contact Seller
                </button>
                <button 
                  onClick={() => setIsContactModalOpen(true)}
                  className="w-full border-2 border-primary text-primary hover:bg-primary/5 py-4 rounded-xl font-bold text-lg transition-all"
                >
                  Schedule Test Drive
                </button>
                <div className="text-center">
                  <Link to="/financing" className="text-primary font-bold hover:underline">Apply for Financing</Link>
                </div>
              </div>

              {/* Seller Mini Card */}
              <div className="bg-surface rounded-2xl p-6 border border-border">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center border border-border overflow-hidden">
                    {car.seller.logo ? (
                      <img src={car.seller.logo} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-xl font-bold text-primary">{car.seller.name[0]}</span>
                    )}
                  </div>
                  <div>
                    <h4 className="font-bold text-text-primary">{car.seller.name}</h4>
                    <div className="flex items-center gap-1 text-sm">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="font-bold">
                        <CountUp to={car.seller.rating} duration={1} formatter={(v) => v.toFixed(1)} />
                      </span>
                      <span className="text-text-secondary">
                        (<CountUp to={car.seller.reviews} duration={1.5} /> reviews)
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-text-secondary mb-4">
                  <MapPin className="w-4 h-4" />
                  <span>{car.location}</span>
                </div>
                <button className="w-full bg-white border border-border py-2.5 rounded-lg text-sm font-bold hover:bg-white/50 transition-colors">
                  View Seller Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Action Bar */}
      <AnimatePresence>
        {isStickyBarVisible && (
          <motion.div
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            exit={{ y: -100 }}
            className="fixed top-16 left-0 right-0 z-40 bg-white border-b border-border shadow-md py-3 hidden md:block"
          >
            <div className="container mx-auto px-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <h3 className="font-bold text-text-primary">
                  {car.year} {car.make} {car.model}
                </h3>
                <span className="text-primary font-bold">{formattedPrice}</span>
              </div>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-4 text-text-secondary">
                  <button 
                    onClick={toggleSave}
                    className={cn(
                      "flex items-center gap-2 transition-colors",
                      isSaved ? "text-red-500" : "hover:text-primary"
                    )}
                  >
                    <Heart className={cn("w-5 h-5", isSaved && "fill-current")} /> <span className="text-sm font-bold">{isSaved ? "Saved" : "Save"}</span>
                  </button>
                  <button className="flex items-center gap-2 hover:text-primary transition-colors">
                    <Share2 className="w-5 h-5" /> <span className="text-sm font-bold">Share</span>
                  </button>
                  <button className="flex items-center gap-2 hover:text-primary transition-colors">
                    <Printer className="w-5 h-5" /> <span className="text-sm font-bold">Print</span>
                  </button>
                </div>
                <button 
                  onClick={() => setIsContactModalOpen(true)}
                  className="bg-primary text-white px-8 py-2.5 rounded-full font-bold hover:bg-primary-dark transition-colors"
                >
                  Contact Seller
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tabs Section */}
      <section id="vehicle-tabs" className="py-12 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="flex border-b border-border mb-8 overflow-x-auto custom-scrollbar">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-8 py-4 text-sm font-bold transition-all relative shrink-0",
                  activeTab === tab ? "text-primary" : "text-text-secondary hover:text-text-primary"
                )}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                  />
                )}
              </button>
            ))}
          </div>

          <div className="min-h-[400px]">
            {activeTab === "Overview" && (
              <div className="max-w-4xl">
                <h3 className="text-2xl font-bold mb-6">Vehicle Overview</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 mb-10">
                  <div className="space-y-4">
                    <p className="text-text-secondary leading-relaxed">
                      This meticulously maintained **{car.year} {car.make} {car.model}** represents the pinnacle of its class. Finished in a stunning premium paint coat and fitted with the **{car.trim}** package, it offers a perfect balance of luxury and performance.
                    </p>
                    <p className="text-text-secondary leading-relaxed">
                      With just **{car.mileage.toLocaleString()} miles**, this vehicle has been thoroughly inspected by our certified technicians and is in exceptional showroom condition.
                    </p>
                  </div>
                  <div className="bg-surface p-6 rounded-3xl border border-border">
                    <h4 className="font-bold mb-4 flex items-center gap-2">
                      <Shield className="w-5 h-5 text-primary" /> Key Details
                    </h4>
                    <ul className="space-y-3">
                      {[
                        { label: "Exterior Color", value: "Premium Metallic" },
                        { label: "Interior", value: car.features.includes("Leather Seats") ? "Full Leather" : "Premium Synthetic" },
                        { label: "Drive System", value: car.specs.driveType },
                        { label: "Warranty", value: "Available" },
                      ].map((item, i) => (
                        <li key={i} className="flex justify-between text-sm py-1 border-b border-border/50 last:border-0">
                          <span className="text-text-secondary">{item.label}</span>
                          <span className="font-bold text-text-primary">{item.value}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { icon: Shield, label: "Clean Title", color: "bg-blue-50 text-blue-600" },
                    { icon: Check, label: "No Accidents", color: "bg-green-50 text-green-600" },
                    { icon: Calendar, label: "One Owner", color: "bg-purple-50 text-purple-600" },
                    { icon: Info, label: "Full Service History", color: "bg-orange-50 text-orange-600" },
                  ].map((badge, i) => (
                    <div key={i} className={cn("flex flex-col items-center justify-center p-6 rounded-3xl font-bold text-center gap-2 border border-transparent hover:border-border transition-all", badge.color)}>
                      <badge.icon className="w-8 h-8 mb-1" />
                      <span className="text-xs uppercase tracking-wider">{badge.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "Gallery" && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {car.images.map((img, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.05 }}
                    className="aspect-video rounded-2xl overflow-hidden cursor-pointer group relative"
                    onClick={() => setActiveImage(idx)}
                  >
                    <img
                      src={img}
                      alt={`${car.model} - ${idx + 1}`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="bg-white/90 backdrop-blur-sm text-text-primary px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                        View Image
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {activeTab === "Features" && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                {[
                  { title: "Safety", items: ["Backup Camera", "Blind Spot Monitor", "Lane Departure Warning", "Parking Sensors"] },
                  { title: "Interior", items: ["Leather Seats", "Heated Seats", "Dual Zone Climate", "Sunroof"] },
                  { title: "Technology", items: ["Navigation System", "Bluetooth", "Premium Audio", "Apple CarPlay"] },
                  { title: "Exterior", items: ["LED Headlights", "Alloy Wheels", "Power Liftgate", "Rain Sensing Wipers"] },
                ].map((group, i) => (
                  <div key={i}>
                    <h4 className="font-bold text-lg mb-6">{group.title}</h4>
                    <ul className="space-y-4">
                      {group.items.map((item, j) => (
                        <li key={j} className="flex items-center gap-3 text-text-secondary">
                          <Check className="w-5 h-5 text-green-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "Specifications" && (
              <div className="max-w-3xl">
                <div className="space-y-8">
                  {[
                    { title: "Engine & Performance", data: { Engine: car.specs.engine, Power: car.specs.performance, "Drive Type": car.specs.driveType } },
                    { title: "Fuel & Battery", data: { "Fuel Type": car.fuelType, "Transmission": car.transmission } },
                    { title: "Dimensions", data: { Dimensions: car.specs.dimensions } },
                  ].map((section, i) => (
                    <div key={i}>
                      <h4 className="font-bold text-lg mb-4">{section.title}</h4>
                      <div className="border border-border rounded-2xl overflow-hidden">
                        {Object.entries(section.data).map(([key, value], j) => (
                          <div key={j} className={cn("flex justify-between p-4", j % 2 === 0 ? "bg-surface" : "bg-white")}>
                            <span className="text-text-secondary font-medium">{key}</span>
                            <span className="text-text-primary font-bold">{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "Seller Info" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div>
                  <h3 className="text-2xl font-bold mb-6">About the Seller</h3>
                  <div className="flex items-center gap-6 mb-8">
                    <div className="w-20 h-20 bg-surface rounded-3xl flex items-center justify-center border border-border overflow-hidden">
                      {car.seller.logo ? (
                        <img src={car.seller.logo} alt="" className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-3xl font-bold text-primary">{car.seller.name[0]}</span>
                      )}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold">{car.seller.name}</h4>
                      <p className="text-text-secondary">Authorized {car.make} Dealer</p>
                    </div>
                  </div>
                  <div className="space-y-4 mb-8">
                    <div className="flex items-center gap-3 text-text-secondary">
                      <MapPin className="w-5 h-5 text-primary" />
                      <span>8421 Stagecoach Rd, Little Rock, AR 72210</span>
                    </div>
                    <div className="flex items-center gap-3 text-text-secondary">
                      <Phone className="w-5 h-5 text-primary" />
                      <span>(501) 455-0612</span>
                    </div>
                    <div className="flex items-center gap-3 text-text-secondary">
                      <Mail className="w-5 h-5 text-primary" />
                      <span>contact@autoluxmarket.com</span>
                    </div>
                  </div>
                </div>
                <div className="bg-surface rounded-3xl p-8 border border-border">
                  <h4 className="font-bold text-lg mb-6">Contact Seller</h4>
                  {isContactSubmitted ? (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-10"
                    >
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Mail className="w-8 h-8 text-green-600" />
                      </div>
                      <h3 className="text-xl font-bold mb-4">Message Sent!</h3>
                      <p className="text-text-secondary mb-8">
                        Your message has been sent to the seller. They will get back to you shortly.
                      </p>
                      <button 
                        onClick={() => setIsContactSubmitted(false)}
                        className="bg-primary text-white px-8 py-3 rounded-xl font-bold"
                      >
                        Send Another Message
                      </button>
                    </motion.div>
                  ) : (
                    <form 
                      className="space-y-4"
                      onSubmit={(e) => {
                        e.preventDefault();
                        setIsContactSubmitted(true);
                      }}
                    >
                    <div className="grid grid-cols-2 gap-4">
                      <input type="text" placeholder="First Name" className="w-full bg-white border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary" />
                      <input type="text" placeholder="Last Name" className="w-full bg-white border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary" />
                    </div>
                    <input type="email" placeholder="Email Address" className="w-full bg-white border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary" />
                    <input type="tel" placeholder="Phone Number" className="w-full bg-white border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary" />
                    <textarea placeholder="Your Message" rows={4} className="w-full bg-white border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary resize-none"></textarea>
                    <button className="w-full bg-primary text-white py-4 rounded-xl font-bold hover:bg-primary-dark transition-colors">
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>

      {/* Related Vehicles */}
      <section className="py-24 bg-surface border-t border-border relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-primary font-bold text-sm uppercase tracking-[0.2em] mb-2 block">Recommendations</span>
              <h2 className="text-4xl font-extrabold text-text-primary tracking-tight">You Might Also Like</h2>
            </div>
            <Link to="/inventory" className="text-primary font-bold flex items-center gap-2 hover:gap-3 transition-all">
              View All Inventory <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedCars.slice(0, 4).map((c) => (
              <CarCard key={c.id} car={c} className="bg-white shadow-sm ring-1 ring-border/50" />
            ))}
          </div>
        </div>
      </section>

      <GalleryModal isOpen={isGalleryModalOpen} onClose={() => setIsGalleryModalOpen(false)} />
      <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} car={car} />
    </div>
  );
};

export default VehicleDetail;
