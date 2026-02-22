/** @format */

const Hero = () => {
  return (
    <section className="bg-[#F2F0F1]">
      {/* Container restricted to 1440px but centered */}
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-end px-6 md:px-16 pt-10 md:pt-0">
        {/* LEFT SIDE - Text Content */}
        <div className="w-full md:w-1/2 md:py-24">
          <h1 className="text-5xl lg:text-7xl font-black leading-[0.95] mb-6 tracking-tighter uppercase italic">
            FIND CLOTHES <br /> THAT MATCHES <br /> YOUR STYLE
          </h1>

          <p className="text-gray-600 text-base mb-8 max-w-[500px]">
            Browse through our diverse range of meticulously crafted garments,
            designed to bring out your individuality and cater to your sense of
            style.
          </p>

          <button className="w-full md:w-auto bg-black text-white px-14 py-4 rounded-full text-base font-medium hover:bg-black/80 transition-all mb-12">
            Shop Now
          </button>

          {/* Stats Section with Divider logic */}
          <div className="flex flex-wrap gap-8 md:gap-12">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold">200+</h3>
              <p className="text-gray-500 text-sm">International Brands</p>
            </div>
            <div className="border-l border-gray-300 pl-8 md:pl-12">
              <h3 className="text-3xl md:text-4xl font-bold">2,000+</h3>
              <p className="text-gray-500 text-sm">High-Quality Products</p>
            </div>
            <div className="border-l border-gray-300 pl-8 md:pl-12">
              <h3 className="text-3xl md:text-4xl font-bold">30,000+</h3>
              <p className="text-gray-500 text-sm">Happy Customers</p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - Image */}
        <div className="w-[42%] relative h-[500px] overflow-hidden">
          {" "}
          {/* Right side - was w-1/2 */}
          <img
            src="/herophoto.jpg"
            alt="Fashion models"
            className="absolute right-0 top-0 h-[700px] w-auto object-cover"
          />
          {/* Decorative stars */}
          <div className="absolute top-10 right-10 text-6xl">✦</div>
          <div className="absolute bottom-32 left-10 text-4xl">✦</div>
        </div>
      </div>

      {/* BRAND BAR - Move this outside if possible, but keep it here for now */}
      <div className="bg-black py-10 w-full overflow-hidden">
        <div className="flex flex-wrap items-center justify-center gap-8 md:justify-around px-6 md:px-16">
          <span className="text-white text-2xl md:text-4xl font-bold tracking-widest">
            VERSACE
          </span>
          <span className="text-white text-2xl md:text-4xl font-bold tracking-widest">
            ZARA
          </span>
          <span className="text-white text-2xl md:text-4xl font-bold tracking-widest">
            GUCCI
          </span>
          <span className="text-white text-2xl md:text-4xl font-bold tracking-widest">
            PRADA
          </span>
          <span className="text-white text-2xl md:text-4xl font-bold tracking-widest">
            Calvin Klein
          </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;

// const Hero = () => {
//   return (
//     <section className="w-full mx-auto px-2 bg-[#F2F0F1]">
//       {/* Main container - splits into 2 columns */}
//       <div className="flex items-end justify-between px-16 py-20 pb-0">
//         {/* LEFT SIDE - Text Content */}
//         <div className="w-[58%] pb-16">
//           {" "}
//           {/* Left side - was w-[55%] */}
//           {/* Main Headline */}
//           <h1 className="text-6xl font-black leading-tight mb-6">
//             FIND CLOTHES
//             <br />
//             THAT MATCHES
//             <br />
//             YOUR STYLE
//           </h1>
//           {/* Description Text */}
//           <p className="text-gray-600 text-base mb-8 max-w-lg">
//             Browse through our diverse range of meticulously crafted garments,
//             designed to bring out your individuality and cater to your sense of
//             style.
//           </p>
//           {/* Shop Now Button */}
//           <button className="bg-black text-white px-12 py-4 rounded-full text-base font-medium hover:bg-gray-800">
//             Shop Now
//           </button>
//           {/* Stats Section */}
//           <div className="flex gap-8 mt-12">
//             {/* International Brands */}
//             <div>
//               <h3 className="text-4xl font-bold">200+</h3>
//               <p className="text-gray-600 text-sm">International Brands</p>
//             </div>

//             {/* High-Quality Products */}
//             <div className="border-l-2 border-gray-300 pl-8">
//               <h3 className="text-4xl font-bold">2,000+</h3>
//               <p className="text-gray-600 text-sm">High-Quality Products</p>
//             </div>

//             {/* Happy Customers */}
//             <div className="border-l-2 border-gray-300 pl-8">
//               <h3 className="text-4xl font-bold">30,000+</h3>
//               <p className="text-gray-600 text-sm">Happy Customers</p>
//             </div>
//           </div>
//         </div>

//         {/* RIGHT SIDE - Image */}
//         <div className="w-[42%] relative h-[500px] overflow-hidden">
//           {" "}
//           {/* Right side - was w-1/2 */}
//           <img
//             src="/herophoto.jpg"
//             alt="Fashion models"
//             className="absolute right-0 top-0 h-[700px] w-auto object-cover"
//           />
//           {/* Decorative stars */}
//           <div className="absolute top-10 right-10 text-6xl">✦</div>
//           <div className="absolute bottom-32 left-10 text-4xl">✦</div>
//         </div>
//       </div>

//       {/* Black Brand Banner - NO GAP */}
//       <div className="bg-black py-10">
//         <div className="flex items-center justify-around px-16">
//           <span className="text-white text-3xl font-bold">VERSACE</span>
//           <span className="text-white text-3xl font-bold">ZARA</span>
//           <span className="text-white text-3xl font-bold">GUCCI</span>
//           <span className="text-white text-3xl font-bold">PRADA</span>
//           <span className="text-white text-3xl font-bold">Calvin Klein</span>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;
