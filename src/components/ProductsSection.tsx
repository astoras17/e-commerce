/** @format */
import { useRef } from "react";
import ProductCard from "./ProductCard";

interface ProductSectionProps {
  title: string;
  products: any[];
}

const ProductsSection = ({ title, products }: ProductSectionProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);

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
    <section className="relative px-4 py-12 max-w-[1440px] mx-auto">
      {/* Title centered exactly like the image */}
      <h2 className="text-4xl md:text-5xl font-black mb-12 tracking-tighter uppercase italic text-center text-black">
        {title}
      </h2>

      <div className="relative group">
        {/* Left Arrow - Positioned on the left side of the products */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-[-20px] top-[35%] -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white border border-gray-200 shadow-lg flex items-center justify-center hover:bg-black hover:text-white transition-all opacity-0 group-hover:opacity-100 hidden md:flex"
        >
          ←
        </button>

        {/* Scroll Container with scrollbar hidden */}
        <div
          ref={scrollRef}
          className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-5 pb-4 scroll-smooth"
        >
          {products.map((product) => (
            <div
              key={product._id}
              className="min-w-full sm:min-w-[calc(50%-10px)] lg:min-w-[calc(25%-15px)] snap-start"
            >
              <ProductCard
                img={product.images?.[0]} // Database array mapping
                title={product.title}
                rating={product.rating ?? 0}
                price={product.price}
                discount={product.discount}
              />
            </div>
          ))}
        </div>

        {/* Right Arrow - Positioned on the right side of the products */}
        <button
          onClick={() => scroll("right")}
          className="absolute right-[-20px] top-[35%] -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white border border-gray-200 shadow-lg flex items-center justify-center hover:bg-black hover:text-white transition-all opacity-0 group-hover:opacity-100 hidden md:flex"
        >
          →
        </button>
      </div>

      <div className="flex justify-center mt-12">
        <button className="px-16 py-4 border border-gray-200 rounded-full font-medium text-lg hover:bg-black hover:text-white transition-all">
          View All
        </button>
      </div>
    </section>
  );
};

export default ProductsSection;
