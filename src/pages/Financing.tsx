import React, { useState, useEffect } from "react";
import { Calculator, ShieldCheck, Zap, Clock, ChevronDown } from "lucide-react";
import CountUp from "../components/CountUp";
import { motion } from "motion/react";

const Financing = () => {
  const [carPrice, setCarPrice] = useState(35000);
  const [downPayment, setDownPayment] = useState(5000);
  const [interestRate, setInterestRate] = useState(4.5);
  const [loanTerm, setLoanTerm] = useState(60);
  const [monthlyPayment, setMonthlyPayment] = useState(0);

  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const principal = carPrice - downPayment;
    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = loanTerm;

    if (monthlyRate === 0) {
      setMonthlyPayment(principal / numberOfPayments);
    } else {
      const x = Math.pow(1 + monthlyRate, numberOfPayments);
      const monthly = (principal * x * monthlyRate) / (x - 1);
      setMonthlyPayment(monthly);
    }
  }, [carPrice, downPayment, interestRate, loanTerm]);

  const formatCurrency = React.useCallback((val: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(val);
  }, []);

  if (isSubmitted) {
    return (
      <div className="bg-white min-h-screen flex items-center justify-center py-20">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md px-4"
        >
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShieldCheck className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold mb-4">Application Received!</h2>
          <p className="text-text-secondary mb-8">
            Your pre-approval application has been successfully submitted. One of our finance specialists will review your details and contact you shortly.
          </p>
          <button 
            onClick={() => setIsSubmitted(false)}
            className="bg-primary text-white px-8 py-3 rounded-xl font-bold"
          >
            Back to Calculator
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      {/* 6.1 HERO */}
      <section className="py-20 bg-primary text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-48 -mt-48 blur-3xl" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-extrabold mb-6"
          >
            Flexible Financing for Every Budget
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/80 mb-10 max-w-2xl mx-auto"
          >
            Get pre-approved in minutes — no impact on your credit score. We work with top lenders to get you the best rates.
          </motion.p>
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            onClick={() => {
              const form = document.getElementById("apply-form");
              if (form) form.scrollIntoView({ behavior: "smooth" });
            }}
            className="bg-white text-primary px-10 py-5 rounded-full font-extrabold text-lg hover:scale-105 transition-transform shadow-xl"
          >
            Apply Now
          </motion.button>
        </div>
      </section>

      {/* 6.2 LOAN CALCULATOR */}
      <section className="py-20 bg-surface">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 bg-white p-8 md:p-12 rounded-[32px] shadow-xl border border-border">
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <Calculator className="w-6 h-6 text-primary" /> Loan Calculator
              </h2>
              <div className="space-y-8">
                <div>
                  <div className="flex justify-between mb-4">
                    <label className="font-bold">Car Price</label>
                    <span className="text-primary font-bold">{formatCurrency(carPrice)}</span>
                  </div>
                  <input
                    type="range"
                    min="5000"
                    max="150000"
                    step="500"
                    value={carPrice}
                    onChange={(e) => setCarPrice(Number(e.target.value))}
                    className="w-full accent-primary"
                  />
                </div>
                <div>
                  <div className="flex justify-between mb-4">
                    <label className="font-bold">Down Payment</label>
                    <span className="text-primary font-bold">{formatCurrency(downPayment)}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max={carPrice * 0.8}
                    step="100"
                    value={downPayment}
                    onChange={(e) => setDownPayment(Number(e.target.value))}
                    className="w-full accent-primary"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="block font-bold mb-4">Interest Rate (%)</label>
                    <input
                      type="number"
                      value={interestRate}
                      onChange={(e) => setInterestRate(Number(e.target.value))}
                      className="w-full bg-surface border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block font-bold mb-4">Loan Term (Months)</label>
                    <select
                      value={loanTerm}
                      onChange={(e) => setLoanTerm(Number(e.target.value))}
                      className="w-full bg-surface border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary"
                    >
                      <option value="24">24 Months</option>
                      <option value="36">36 Months</option>
                      <option value="48">48 Months</option>
                      <option value="60">60 Months</option>
                      <option value="72">72 Months</option>
                      <option value="84">84 Months</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-primary text-white p-10 rounded-[32px] shadow-2xl sticky top-24">
              <h3 className="text-xl font-bold mb-8 opacity-80 uppercase tracking-wider">Estimated Payment</h3>
              <div className="mb-10">
                <span className="text-6xl font-extrabold">
                  <CountUp to={monthlyPayment} duration={0.5} formatter={formatCurrency} />
                </span>
                <span className="text-xl opacity-60 ml-2">/mo</span>
              </div>
              <div className="space-y-6 mb-10">
                <div className="flex justify-between py-4 border-b border-white/10">
                  <span className="opacity-70">Total Loan Amount</span>
                  <span className="font-bold">
                    <CountUp to={carPrice - downPayment} duration={0.5} formatter={formatCurrency} />
                  </span>
                </div>
                <div className="flex justify-between py-4 border-b border-white/10">
                  <span className="opacity-70">Total Interest</span>
                  <span className="font-bold">
                    <CountUp to={monthlyPayment * loanTerm - (carPrice - downPayment)} duration={0.5} formatter={formatCurrency} />
                  </span>
                </div>
                <div className="flex justify-between py-4 border-b border-white/10">
                  <span className="opacity-70">Total Cost</span>
                  <span className="font-bold">
                    <CountUp to={monthlyPayment * loanTerm + downPayment} duration={0.5} formatter={formatCurrency} />
                  </span>
                </div>
              </div>
              <button 
                onClick={() => {
                  const form = document.getElementById("apply-form");
                  if (form) form.scrollIntoView({ behavior: "smooth" });
                }}
                className="w-full bg-white text-primary py-5 rounded-xl font-extrabold text-lg hover:scale-105 transition-transform"
              >
                Get Pre-Approved
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6.3 HOW IT WORKS */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-16">How Financing Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { step: 1, title: "Check Your Rate", desc: "Fill out our simple form to see your personalized rates.", icon: Zap },
              { step: 2, title: "Get Pre-Approved", desc: "Receive a pre-approval letter in minutes.", icon: ShieldCheck },
              { step: 3, title: "Shop with Confidence", desc: "Use your pre-approval to buy your dream car.", icon: Clock },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center mb-6">
                  <item.icon className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-text-secondary leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6.4 APPLY FORM */}
      <section id="apply-form" className="py-20 bg-surface">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-[32px] shadow-xl border border-border">
            <h2 className="text-2xl font-bold mb-8 text-center">Start Your Application</h2>
            <form 
              className="space-y-6"
              onSubmit={(e) => {
                e.preventDefault();
                setIsSubmitted(true);
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="col-span-2">
                  <label className="block text-sm font-bold mb-2">Full Name</label>
                  <input type="text" placeholder="John Doe" className="w-full bg-surface border border-border rounded-xl px-4 py-3" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Email Address</label>
                  <input type="email" placeholder="john@example.com" className="w-full bg-surface border border-border rounded-xl px-4 py-3" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Phone Number</label>
                  <input type="tel" placeholder="(555) 000-0000" className="w-full bg-surface border border-border rounded-xl px-4 py-3" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Employment Status</label>
                  <select className="w-full bg-surface border border-border rounded-xl px-4 py-3">
                    <option>Full-time</option>
                    <option>Part-time</option>
                    <option>Self-employed</option>
                    <option>Retired</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Annual Income</label>
                  <input type="number" placeholder="e.g. 60000" className="w-full bg-surface border border-border rounded-xl px-4 py-3" />
                </div>
              </div>
              <button className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-primary-dark transition-colors">
                Submit Application
              </button>
              <p className="text-xs text-text-secondary text-center">
                By submitting, you agree to our Privacy Policy and Terms of Service. This will not affect your credit score.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* 6.5 PARTNER LENDERS */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-xl font-bold text-center mb-12 text-text-secondary uppercase tracking-widest">Our Partner Lenders</h2>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale">
            <span className="text-3xl font-black italic">CHASE</span>
            <span className="text-3xl font-black italic">CAPITAL ONE</span>
            <span className="text-3xl font-black italic">ALLY</span>
            <span className="text-3xl font-black italic">WELLS FARGO</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Financing;
