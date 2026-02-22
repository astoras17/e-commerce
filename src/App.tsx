/** @format */

import { useEffect, useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductsSection from "./components/ProductsSection";
import CategoriesBrowse from "./components/CategoriesBrowse";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

function App() {
  const [newArrivals, setNewArrivals] = useState<any[]>([]);
  const [topSelling, setTopSelling] = useState<any[]>([]);

  // console.log("Line 11", newArrivals);
  // const a = { a: 5 };
  // const b = { a: 5 };
  // console.log(
  //   JSON.stringify(a) == JSON.stringify(b),
  //   JSON.stringify(a),
  //   JSON.stringify(b)
  // );

  useEffect(() => {
    setNewArrivals([{ a: 1 }]);
    console.log("First Use  Effect", newArrivals);
    fetch("http://localhost:5000/api/products/new-arrivals")
      .then((res) => res.json())
      .then(({ data, count }) => {
        console.log(count, data);
        setNewArrivals(data);
        console.log("Data Fetched New Arrivals");
      })
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  useEffect(() => {
    setTopSelling([{ a: 1 }]);
    console.log("Use Effect", topSelling);
    fetch("http://localhost:5000/api/products/top-selling")
      .then((res) => res.json())
      .then(({ data, count }) => {
        console.log(count, data);
        setTopSelling(data);
        console.log("Data Fetched Top Selling");
      })
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />
      <Hero />
      <div className="max-w-7xl mx-auto px-4 py-10">
        <ProductsSection title="NEW ARRIVALS" products={newArrivals} />
      </div>
      {/* Separator line */}
      <hr className="max-w-7xl mx-auto border-t border-gray-100 my-10" />
      <div className="max-w-7xl mx-auto px-4 py-10">
        <ProductsSection title="TOP SELLING" products={topSelling} />
      </div>
      <CategoriesBrowse />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;
