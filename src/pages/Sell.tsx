import React from "react";
import { Clock, ShieldCheck, Zap, DollarSign, ChevronDown, HelpCircle } from "lucide-react";
import { mockTestimonials } from "../data/mockCars";
import CountUp from "../components/CountUp";
import { cn } from "../lib/utils";
import { motion } from "motion/react";

const Sell = () => {
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const faqs = [
    { q: "How do you determine my car's value?", a: "We use real-time market data, recent sales of similar vehicles, and the specific details you provide about your car's condition and history." },
    { q: "Is the valuation offer guaranteed?", a: "The instant valuation is an estimate. A final offer will be made after a physical or virtual inspection of the vehicle." },
    { q: "How long does the process take?", a: "You can get a valuation in under 2 minutes. Once you accept an offer, we can often complete the sale and pay you within 24-48 hours." },
    { q: "What documents do I need to sell my car?", a: "You'll typically need your vehicle title (V5C), a valid ID, and any service history or maintenance records you have." },
  ];

  const currencyFormatter = React.useCallback((val: number) => `$${Math.floor(val).toLocaleString()}`, []);

  return (
    <div className="bg-white min-h-screen">
      {/* 5.1 HERO */}
      <section className="py-20 bg-surface overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h1 className="text-4xl md:text-6xl font-extrabold text-text-primary mb-6 leading-tight">
                Sell or Trade Your Car — <span className="text-primary">Fast & Easy</span>
              </h1>
              <p className="text-xl text-text-secondary mb-10 leading-relaxed">
                Get a free instant valuation in under 2 minutes. We offer the best market prices and a hassle-free experience.
              </p>
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-green-500" />
                  <span className="font-bold">Trusted by <CountUp to={10000} duration={2.5} />+ Sellers</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-yellow-500" />
                  <span className="font-bold">Instant Valuation</span>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&q=80&w=1000"
                alt="Sell Car"
                className="rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-border">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-text-secondary">Highest Offer</p>
                    <p className="text-xl font-bold text-text-primary">
                      <CountUp to={42500} duration={2} formatter={currencyFormatter} />
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5.2 HOW IT WORKS */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-16">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { step: 1, title: "Enter Details", desc: "Provide your car's make, model, year, and mileage.", icon: Clock },
              { step: 2, title: "Get Valuation", desc: "Receive an instant estimate based on current market data.", icon: DollarSign },
              { step: 3, title: "Get Paid", desc: "Accept the offer and receive payment directly to your account.", icon: Zap },
            ].map((item, i) => (
              <div key={i} className="relative flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center mb-6 relative">
                  <item.icon className="w-10 h-10 text-primary" />
                  <span className="absolute -top-2 -right-2 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm border-4 border-white">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-text-secondary leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5.3 VALUATION FORM */}
      <section className="py-20 bg-surface">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-[32px] shadow-xl border border-border">
            <h2 className="text-2xl font-bold mb-8 text-center">Get Your Instant Valuation</h2>
            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10"
              >
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <DollarSign className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Valuation Ready!</h3>
                <p className="text-text-secondary mb-8">
                  Based on your car's details, your estimated market value is <span className="text-primary font-bold">$32,500 - $35,000</span>. One of our specialists will contact you to finalize the offer.
                </p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="bg-primary text-white px-8 py-3 rounded-xl font-bold"
                >
                  Get Another Valuation
                </button>
              </motion.div>
            ) : (
              <form 
                className="space-y-6"
                onSubmit={(e) => {
                  e.preventDefault();
                  setIsSubmitted(true);
                }}
              >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold mb-2">Make</label>
                  <select className="w-full bg-surface border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary">
                    <option>Select Make</option>
                    <option>Nissan</option>
                    <option>Tesla</option>
                    <option>Ford</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Model</label>
                  <select className="w-full bg-surface border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary">
                    <option>Select Model</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Year</label>
                  <select className="w-full bg-surface border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary">
                    <option>Select Year</option>
                    <option>2024</option>
                    <option>2023</option>
                    <option>2022</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Mileage</label>
                  <input type="number" placeholder="e.g. 15000" className="w-full bg-surface border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Condition</label>
                  <select className="w-full bg-surface border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary">
                    <option>Excellent</option>
                    <option>Good</option>
                    <option>Fair</option>
                    <option>Poor</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Postcode / ZIP</label>
                  <input type="text" placeholder="e.g. 90210" className="w-full bg-surface border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary" />
                </div>
              </div>
              <button className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20">
                Get My Valuation
              </button>
            </form>
          )}
        </div>
      </div>
    </section>

      {/* 5.4 WHY SELL WITH US */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-16">Why Sell With Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Free Valuation", desc: "No hidden costs, get your estimate for free.", icon: DollarSign },
              { title: "Fast Payment", desc: "Get paid within 24-48 hours of sale.", icon: Zap },
              { title: "No Hidden Fees", desc: "What we offer is what you get.", icon: ShieldCheck },
              { title: "Trusted Platform", desc: "Thousands of successful sales every month.", icon: HelpCircle },
            ].map((benefit, i) => (
              <div key={i} className="bg-surface p-8 rounded-2xl border border-border hover:border-primary transition-colors group">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                  <benefit.icon className="w-6 h-6 text-primary group-hover:text-white" />
                </div>
                <h4 className="font-bold text-lg mb-4">{benefit.title}</h4>
                <p className="text-text-secondary text-sm leading-relaxed">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5.6 FAQ ACCORDION */}
      <section className="py-20 bg-surface">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-white rounded-2xl border border-border overflow-hidden">
                <summary className="flex items-center justify-between p-6 cursor-pointer font-bold text-text-primary list-none">
                  {faq.q}
                  <ChevronDown className="w-5 h-5 text-text-secondary group-open:rotate-180 transition-transform" />
                </summary>
                <div className="px-6 pb-6 text-text-secondary leading-relaxed">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Sell;
