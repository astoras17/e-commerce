/** @format */

import React, { useRef } from "react";
import { FaCheckCircle, FaStar } from "react-icons/fa";

const reviews = [
  {
    name: "Sarah M.",
    text: "I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations.",
  },
  {
    name: "Alex K.",
    text: "Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable.",
  },
  {
    name: "James L.",
    text: "As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point.",
  },
  {
    name: "Mooen H.",
    text: "As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point.",
  },
];

const Testimonials = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Arrow Logic
  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo =
        direction === "left"
          ? scrollLeft - clientWidth
          : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <section className="max-w-[1440px] mx-auto px-6 md:px-16 py-20 overflow-hidden py-20 pb-80">
      <div className="flex items-end justify-between mb-10">
        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-tight">
          OUR HAPPY CUSTOMERS
        </h2>
        <div className="flex gap-4">
          <button
            onClick={() => scroll("left")}
            className="text-2xl p-2 hover:opacity-50"
          >
            ←
          </button>
          <button
            onClick={() => scroll("right")}
            className="text-2xl p-2 hover:opacity-50"
          >
            →
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto pb-8 no-scrollbar snap-x snap-mandatory"
      >
        {reviews.map((review, idx) => (
          <div
            key={idx}
            className="min-w-[350px] md:min-w-[400px] p-8 border border-gray-200 rounded-[20px] snap-start"
          >
            <div className="flex gap-1 mb-4 text-[#FFC633]">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} />
              ))}
            </div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl font-bold">{review.name}</span>
              <FaCheckCircle className="text-[#01AB31]" />
            </div>
            <p className="text-gray-600 leading-relaxed italic">
              "{review.text}"
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
