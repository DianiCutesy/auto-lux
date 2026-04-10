import React from "react";
import { createBrowserRouter, RouterProvider, Navigate, Link } from "react-router-dom";
import { motion } from "motion/react";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Inventory from "./pages/Inventory";
import VehicleDetail from "./pages/VehicleDetail";
import Sell from "./pages/Sell";
import Financing from "./pages/Financing";
import Contact from "./pages/Contact";
import About from "./pages/About";

// Placeholder pages for missing routes
const Privacy = () => <div className="container mx-auto p-20 text-center"><h1 className="text-3xl font-bold mb-4">Privacy Policy</h1><p>Coming soon...</p></div>;
const Terms = () => <div className="container mx-auto p-20 text-center"><h1 className="text-3xl font-bold mb-4">Terms of Service</h1><p>Coming soon...</p></div>;
const Account = () => <div className="container mx-auto p-20 text-center"><h1 className="text-3xl font-bold mb-4">My Account</h1><p>Coming soon...</p></div>;
const NotFound = () => (
  <div className="min-h-[80vh] flex items-center justify-center bg-surface">
    <div className="container mx-auto px-4 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md mx-auto"
      >
        <div className="w-24 h-24 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-8 rotate-12">
          <span className="text-5xl font-black text-primary">!</span>
        </div>
        <h1 className="text-8xl font-black text-text-primary mb-4 tracking-tighter">404</h1>
        <h2 className="text-3xl font-bold mb-4">Lost in the Showroom?</h2>
        <p className="text-text-secondary mb-10 text-lg">
          The vehicle or page you're looking for seems to have been moved or sold. Let's get you back on the right track.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/"
            className="w-full sm:w-auto bg-primary text-white px-8 py-4 rounded-xl font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
          >
            Go Home
          </Link>
          <Link
            to="/inventory"
            className="w-full sm:w-auto bg-white border border-border px-8 py-4 rounded-xl font-bold hover:bg-surface transition-all"
          >
            Browse Inventory
          </Link>
        </div>
      </motion.div>
    </div>
  </div>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "inventory",
        element: <Inventory />,
      },
      {
        path: "inventory/:id",
        element: <VehicleDetail />,
      },
      {
        path: "sell",
        element: <Sell />,
      },
      {
        path: "financing",
        element: <Financing />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "privacy",
        element: <Privacy />,
      },
      {
        path: "terms",
        element: <Terms />,
      },
      {
        path: "account",
        element: <Account />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
