import React from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Users, Award, Clock, MapPin, Phone, Mail, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import CountUp from "../components/CountUp";

const About = () => {
  const stats = [
    { label: "Years in Business", value: 35, suffix: "+" },
    { label: "Cars Sold", value: 50000, suffix: "+" },
    { label: "Happy Customers", value: 100, suffix: "%" },
    { label: "Expert Staff", value: 25, suffix: "+" },
  ];

  const features = [
    {
      title: "Quality Selection",
      description: "We thoroughly vet all our vehicles before they hit the showroom floor. No bad accidents, structural or flood damage.",
      icon: CheckCircle2,
    },
    {
      title: "Trusted Service",
      description: "Serving Little Rock and surrounding areas for over three decades with integrity and transparency.",
      icon: Award,
    },
    {
      title: "Expert Financing",
      description: "Our finance team works with all credit types to get you behind the wheel of your dream car.",
      icon: Users,
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1492144534655-ad79c964c9d7?auto=format&fit=crop&q=80&w=2000"
            alt="Modern Luxury Showroom"
            className="w-full h-full object-cover brightness-50"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center text-white">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            About Autolux Market
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl max-w-2xl mx-auto opacity-90"
          >
            Arkansas' #1 pre-owned car dealership with a variety of used cars, trucks, and SUVs.
          </motion.p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-surface border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">
                  <CountUp 
                    to={stat.value} 
                    duration={2} 
                    formatter={(v) => `${Math.floor(v).toLocaleString()}${stat.suffix}`} 
                  />
                </div>
                <div className="text-sm text-text-secondary font-medium uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-4xl font-bold mb-6">Welcome to Autolux Market</h2>
              <p className="text-text-secondary text-lg mb-6 leading-relaxed">
                We offer the best mix of used cars, pickup trucks and 4-wheel drive SUVs around! And you can rest easy knowing that we thoroughly vet all our vehicles before they even hit the showroom floor. No bad accidents, structural or flood damage, just reliable and affordable vehicles with clean titles in tow.
              </p>
              <p className="text-text-secondary text-lg mb-8 leading-relaxed">
                Our mission is to provide a stress-free car buying experience. We believe in transparency, quality, and building long-term relationships with our customers. Whether you're looking for your first car or a reliable family SUV, we're here to help.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/inventory"
                  className="bg-primary text-white px-8 py-4 rounded-xl font-bold hover:bg-primary/90 transition-all flex items-center gap-2"
                >
                  Browse Inventory <ChevronRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/contact"
                  className="bg-surface text-text-primary px-8 py-4 rounded-xl font-bold hover:bg-border transition-all"
                >
                  Contact Us
                </Link>
              </div>
            </div>
            <div className="lg:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feature, idx) => (
                <div key={idx} className="bg-surface p-8 rounded-3xl border border-border hover:border-primary transition-all group">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-primary group-hover:text-white transition-all">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Location & Hours */}
      <section className="py-20 bg-surface">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-[40px] border border-border overflow-hidden shadow-sm">
            <div className="flex flex-col lg:flex-row">
              <div className="lg:w-1/2 p-12 lg:p-16">
                <h2 className="text-3xl font-bold mb-8">Visit Our Showroom</h2>
                <div className="space-y-8">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">Address</h4>
                      <p className="text-text-secondary">8421 Stagecoach Rd<br />Little Rock, AR 72210</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">Hours</h4>
                      <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-sm text-text-secondary">
                        <span>Mon - Fri:</span>
                        <span>8:30 AM - 7:00 PM</span>
                        <span>Saturday:</span>
                        <span>9:00 AM - 6:00 PM</span>
                        <span>Sunday:</span>
                        <span className="text-red-500">Closed</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">Phone</h4>
                      <p className="text-text-secondary">(501) 455-0612</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="lg:w-1/2 h-[400px] lg:h-auto">
                <iframe
                  title="Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3278.4321!2d-92.40476!3d34.78193!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDQ2JzU0LjkiTiA5MsKwMjQnMTcuMSJX!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
