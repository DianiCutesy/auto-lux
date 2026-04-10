import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Search, User, Menu, X, Car, ChevronDown } from "lucide-react";
import { cn } from "../lib/utils";
import { motion, AnimatePresence } from "motion/react";
import GalleryModal from "./GalleryModal";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isGalleryModalOpen, setIsGalleryModalOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinks = [
    { 
      name: "Inventory", 
      path: "/inventory",
      dropdown: [
        { name: "All Inventory", path: "/inventory" },
        { name: "Gallery", path: "#", isGalleryTrigger: true },
        { name: "Cars", path: "/inventory?type=Sedan" },
        { name: "Trucks", path: "/inventory?type=Truck" },
        { name: "SUVs", path: "/inventory?type=SUV" },
        { name: "Cars under $20K", path: "/inventory?price=0-20000" },
      ]
    },
    { 
      name: "Finance", 
      path: "/financing",
      dropdown: [
        { name: "Apply for Financing", path: "/financing#apply-form" },
        { name: "Loan Calculator", path: "/financing" },
      ]
    },
    { 
      name: "About Us", 
      path: "/about",
      dropdown: [
        { name: "About Us", path: "/about" },
        { name: "Contact Us", path: "/contact" },
        { name: "Testimonials", path: "/#testimonials" },
      ]
    },
    { name: "Gallery", path: "#", isGalleryTrigger: true },
    { name: "Sell Your Car", path: "/sell" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "bg-white h-16 shadow-md" : "bg-white/90 backdrop-blur-sm h-20"
      )}
    >
      <div className="container mx-auto px-4 h-full flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-primary p-1.5 rounded-lg">
            <Car className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-text-primary">
            AUTOLUX<span className="text-primary">MARKET</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8 h-full" ref={dropdownRef}>
          {navLinks.map((link) => (
            <div 
              key={link.name} 
              className="relative h-full flex items-center"
              onMouseEnter={() => setActiveDropdown(link.name)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              {link.isGalleryTrigger ? (
                <button
                  onClick={() => setIsGalleryModalOpen(true)}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-primary flex items-center gap-1 py-4 text-text-secondary"
                  )}
                >
                  {link.name}
                </button>
              ) : (
                <Link
                  to={link.path}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-primary flex items-center gap-1 py-4",
                    location.pathname === link.path ? "text-primary" : "text-text-secondary"
                  )}
                >
                  {link.name}
                  {link.dropdown && <ChevronDown className={cn("w-4 h-4 transition-transform", activeDropdown === link.name && "rotate-180")} />}
                </Link>
              )}

              {/* Dropdown Menu */}
              <AnimatePresence>
                {link.dropdown && activeDropdown === link.name && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 w-56 bg-white border border-border rounded-2xl shadow-xl py-4 z-50"
                  >
                    {link.dropdown.map((item: any) => (
                      item.isGalleryTrigger ? (
                        <button
                          key={item.name}
                          onClick={() => {
                            setIsGalleryModalOpen(true);
                            setActiveDropdown(null);
                          }}
                          className="w-full text-left block px-6 py-2.5 text-sm text-text-secondary hover:text-primary hover:bg-surface transition-all"
                        >
                          {item.name}
                        </button>
                      ) : (
                        <Link
                          key={item.name}
                          to={item.path}
                          className="block px-6 py-2.5 text-sm text-text-secondary hover:text-primary hover:bg-surface transition-all"
                          onClick={() => setActiveDropdown(null)}
                        >
                          {item.name}
                        </Link>
                      )
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-4">
          <button
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="p-2 text-text-secondary hover:text-primary transition-colors"
          >
            <Search className="w-5 h-5" />
          </button>
          <Link to="/account" className="p-2 text-text-secondary hover:text-primary transition-colors">
            <User className="w-5 h-5" />
          </Link>
          <Link
            to="/sell"
            className="bg-primary text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-primary-dark transition-colors"
          >
            List Your Car
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden p-2 text-text-primary"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/50 lg:hidden"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-3/4 max-w-sm bg-white z-50 lg:hidden shadow-2xl"
            >
              <div className="p-6 flex flex-col h-full overflow-y-auto">
                <div className="flex justify-end mb-8">
                  <button onClick={() => setIsMobileMenuOpen(false)}>
                    <X className="w-6 h-6 text-text-primary" />
                  </button>
                </div>
                <nav className="flex flex-col gap-6">
                  {navLinks.map((link: any) => (
                    <div key={link.name} className="space-y-4">
                      {link.isGalleryTrigger ? (
                        <button
                          onClick={() => {
                            setIsGalleryModalOpen(true);
                            setIsMobileMenuOpen(false);
                          }}
                          className="text-lg font-semibold transition-colors flex items-center justify-between text-text-primary"
                        >
                          {link.name}
                        </button>
                      ) : (
                        <Link
                          to={link.path}
                          onClick={() => !link.dropdown && setIsMobileMenuOpen(false)}
                          className={cn(
                            "text-lg font-semibold transition-colors flex items-center justify-between",
                            location.pathname === link.path ? "text-primary" : "text-text-primary"
                          )}
                        >
                          {link.name}
                        </Link>
                      )}
                      {link.dropdown && (
                        <div className="pl-4 flex flex-col gap-3 border-l border-border">
                          {link.dropdown.map((item: any) => (
                            item.isGalleryTrigger ? (
                              <button
                                key={item.name}
                                onClick={() => {
                                  setIsGalleryModalOpen(true);
                                  setIsMobileMenuOpen(false);
                                }}
                                className="text-left text-sm text-text-secondary hover:text-primary"
                              >
                                {item.name}
                              </button>
                            ) : (
                              <Link
                                key={item.name}
                                to={item.path}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="text-sm text-text-secondary hover:text-primary"
                              >
                                {item.name}
                              </Link>
                            )
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </nav>
                <div className="mt-auto pt-8 border-t border-border flex flex-col gap-4">
                  <Link
                    to="/sell"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full bg-primary text-white py-3 rounded-xl text-center font-bold"
                  >
                    List Your Car
                  </Link>
                  <Link
                    to="/account"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full border border-border py-3 rounded-xl text-center font-bold flex items-center justify-center gap-2"
                  >
                    <User className="w-5 h-5" /> Account
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Search Overlay (Desktop) */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-t border-border shadow-lg p-4 hidden lg:block"
          >
            <div className="container mx-auto flex items-center gap-4">
              <Search className="w-5 h-5 text-text-secondary" />
              <input
                type="text"
                placeholder="Search by make, model, or keyword..."
                className="flex-1 bg-transparent border-none focus:ring-0 text-lg py-2"
                autoFocus
              />
              <button
                onClick={() => setIsSearchOpen(false)}
                className="text-text-secondary hover:text-text-primary"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <GalleryModal isOpen={isGalleryModalOpen} onClose={() => setIsGalleryModalOpen(false)} />
    </header>
  );
};

export default Header;
