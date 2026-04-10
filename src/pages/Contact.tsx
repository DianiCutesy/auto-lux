import React, { useState } from "react";
import { Mail, Phone, MapPin, Clock, Facebook, Instagram, Twitter, Send } from "lucide-react";
import { motion } from "motion/react";

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Header */}
      <section className="py-20 bg-surface">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-text-primary mb-6">Get in Touch</h1>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Have questions about a vehicle or want to list your own? Our team is here to help you every step of the way.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left Column: Info */}
            <div>
              <h2 className="text-3xl font-bold mb-8">Contact Information</h2>
              <div className="space-y-8 mb-12">
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center shrink-0">
                    <MapPin className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Our Location</h4>
                    <p className="text-text-secondary leading-relaxed">
                      8421 Stagecoach Rd<br />
                      Little Rock, AR 72210
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center shrink-0">
                    <Phone className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Phone Number</h4>
                    <p className="text-text-secondary leading-relaxed">
                      Main: (501) 455-0612<br />
                      Support: (501) 455-0613
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center shrink-0">
                    <Mail className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Email Address</h4>
                    <p className="text-text-secondary leading-relaxed">
                      info@autoluxmarket.com<br />
                      support@autoluxmarket.com
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center shrink-0">
                    <Clock className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Business Hours</h4>
                    <p className="text-text-secondary leading-relaxed">
                      Mon - Fri: 8:30 AM - 7:00 PM<br />
                      Saturday: 9:00 AM - 6:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <a href="#" className="w-12 h-12 rounded-xl bg-surface border border-border flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                  <Facebook className="w-6 h-6" />
                </a>
                <a href="#" className="w-12 h-12 rounded-xl bg-surface border border-border flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                  <Instagram className="w-6 h-6" />
                </a>
                <a href="#" className="w-12 h-12 rounded-xl bg-surface border border-border flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                  <Twitter className="w-6 h-6" />
                </a>
              </div>
            </div>

            {/* Right Column: Form */}
            <div className="bg-surface rounded-[32px] p-8 md:p-12 border border-border shadow-xl">
              <h2 className="text-2xl font-bold mb-8">Send us a Message</h2>
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white p-12 rounded-2xl text-center border border-primary/20 shadow-sm"
                >
                  <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Send className="w-10 h-10 text-green-500" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Message Sent!</h3>
                  <p className="text-text-secondary mb-8 leading-relaxed">
                    Thank you for reaching out. Our team has received your message and will get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="text-primary font-bold hover:underline"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form 
                  className="space-y-6"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setIsSubmitted(true);
                    (e.target as HTMLFormElement).reset();
                  }}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold mb-2">Full Name</label>
                      <input type="text" required placeholder="John Doe" className="w-full bg-white border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-2">Email Address</label>
                      <input type="email" required placeholder="john@example.com" className="w-full bg-white border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2">Phone Number</label>
                    <input type="tel" placeholder="(555) 000-0000" className="w-full bg-white border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2">Subject</label>
                    <select className="w-full bg-white border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary">
                      <option>General Inquiry</option>
                      <option>Buying a Car</option>
                      <option>Selling a Car</option>
                      <option>Financing Question</option>
                      <option>Technical Support</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2">Message</label>
                    <textarea required placeholder="How can we help you?" rows={5} className="w-full bg-white border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary resize-none"></textarea>
                  </div>
                  <button type="submit" className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20">
                    <Send className="w-5 h-5" />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[500px] bg-gray-200 relative">
        <iframe
          title="Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3278.4321!2d-92.40476!3d34.78193!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDQ2JzU0LjkiTiA5MsKwMjQnMTcuMSJX!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
          className="w-full h-full border-none"
          allowFullScreen
          loading="lazy"
        ></iframe>
      </section>
    </div>
  );
};

export default Contact;
