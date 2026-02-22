/** @format */

const CategoriesBrowse = () => {
  return (
    <section className="max-w-[1440px] mx-auto px-6 md:px-16 py-20">
      <div className="bg-[#F0F0F0] rounded-[40px] p-8 md:p-16">
        <h2 className="text-4xl md:text-5xl font-black text-center mb-16 uppercase tracking-tighter">
          BROWSE BY DRESS STYLE
        </h2>

        {/* The Grid: 3 columns allows for the 1-span and 2-span items */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Row 1: Casual (Small) & Formal (Large) */}
          <div className="relative h-[289px] bg-white rounded-3xl overflow-hidden group md:col-span-1">
            <h3 className="absolute top-6 left-8 text-2xl md:text-3xl font-bold z-10">
              Casual
            </h3>
            <img
              src="/casual.png"
              alt="Casual"
              className="absolute right-[-300px] top-15 h-full w-auto scale-250 transition-transform duration-500 group-hover:scale-280"
            />
          </div>

          <div className="relative h-[289px] bg-white rounded-3xl overflow-hidden group md:col-span-2">
            <h3 className="absolute top-6 left-8 text-2xl  md:text-3xl font-bold z-10">
              Formal
            </h3>
            <img
              src="/formal.png"
              alt="Formal"
              className="w-full h-full object-cover object-right-top absolute right-[-250px] scale-150 transition-transform duration-500 group-hover:scale-180"
            />
          </div>

          {/* Row 2: Party (Large) & Gym (Small) */}
          <div className="relative h-[289px] bg-white rounded-3xl overflow-hidden group md:col-span-2">
            <h3 className="absolute top-6 left-8 text-2xl md:text-3xl font-bold z-10">
              Party
            </h3>
            <img
              src="/party.png"
              alt="Party"
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
            />
          </div>

          <div className="relative h-[289px] bg-white rounded-3xl overflow-hidden group md:col-span-1">
            <h3 className="absolute top-6 left-8 text-2xl md:text-3xl font-bold z-10">
              Gym
            </h3>
            <img
              src="/gym.png"
              alt="Gym"
              className="w-full h-50% object-cover object-top scale-150 absolute top-[-250px] transition-transform duration-500 group-hover:scale-170"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoriesBrowse;
