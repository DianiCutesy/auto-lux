import React, { useState } from "react";
import { X, Send, Phone, Mail, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Car } from "../types";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  car: Car;
}

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose, car }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-0 m-auto w-full max-w-2xl h-fit max-h-[90vh] bg-white rounded-[32px] shadow-2xl z-[110] overflow-hidden flex flex-col md:flex-row"
          >
            {/* Left: Car Info Panel */}
            <div className="md:w-5/12 bg-surface p-8 flex flex-col justify-between border-r border-border">
              <div>
                <button
                  onClick={onClose}
                  className="md:hidden absolute top-4 right-4 p-2 bg-white rounded-full shadow-sm"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="aspect-video rounded-2xl overflow-hidden mb-6 border border-border">
                  <img src={car.images[0]} alt={car.model} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-xl font-bold text-text-primary mb-2">
                  {car.year} {car.make} {car.model}
                </h3>
                <p className="text-sm text-text-secondary font-medium mb-4">{car.trim}</p>
                <div className="text-2xl font-black text-primary mb-6">
                  {new Intl.NumberFormat("en-US", {
                    style: "currency",
                    currency: "USD",
                    maximumFractionDigits: 0,
                  }).format(car.price)}
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-sm text-text-secondary">
                  <Phone className="w-4 h-4 text-primary" />
                  <span className="font-bold">(501) 455-0612</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-text-secondary">
                  <Mail className="w-4 h-4 text-primary" />
                  <span className="font-medium">sales@autolux.com</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-text-secondary">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span className="font-medium">Little Rock, AR</span>
                </div>
              </div>
            </div>

            {/* Right: Form Panel */}
            <div className="md:w-7/12 p-8 md:p-10 relative">
              <button
                onClick={onClose}
                className="hidden md:flex absolute top-6 right-6 p-2 text-text-secondary hover:text-primary transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              {isSubmitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10">
                  <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6">
                    <Send className="w-10 h-10 text-green-500" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Inquiry Sent!</h3>
                  <p className="text-text-secondary mb-8">
                    Our sales team will contact you within 24 hours regarding this vehicle.
                  </p>
                  <button
                    onClick={onClose}
                    className="bg-primary text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-primary/20"
                  >
                    Close Window
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-bold mb-8">Inquire Now</h2>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setIsSubmitted(true);
                    }}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-text-secondary uppercase">First Name</label>
                        <input required type="text" className="w-full bg-surface border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-all" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-text-secondary uppercase">Last Name</label>
                        <input required type="text" className="w-full bg-surface border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-all" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-text-secondary uppercase">Email Address</label>
                      <input required type="email" className="w-full bg-surface border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-text-secondary uppercase">Phone Number</label>
                      <input required type="tel" className="w-full bg-surface border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-text-secondary uppercase">Message</label>
                      <textarea required rows={3} defaultValue={`I'm interested in this ${car.year} ${car.make} ${car.model}. Please contact me with more information.`} className="w-full bg-surface border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-all resize-none" />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all mt-4"
                    >
                      Send Message
                    </button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ContactModal;
