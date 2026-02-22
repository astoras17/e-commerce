import React from 'react';

const Navbar = () => {
  return (
    <header className="w-full bg-white">
      {/* Top Banner */}
      <div className="bg-black text-white text-sm py-2.5 px-4 text-center">
        Sign up and get 20% off to your first order.{' '}
        <a href="#" className="underline font-medium hover:text-gray-300">
          Sign Up Now
        </a>
        {/* Close button */}
        <button className="absolute right-4 top-2 text-white hover:text-gray-300">
          ✕
        </button>
      </div>

      {/* Main Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 border-b">
        {/* Logo */}
        <div className="text-3xl font-bold">SHOP.CO</div>

        {/* Navigation Links */}
        <ul className="flex gap-6 text-base">
          <li className="cursor-pointer hover:text-gray-600 flex items-center gap-1">
            Shop <span className="text-xs">▾</span>
          </li>
          <li className="cursor-pointer hover:text-gray-600">On Sale</li>
          <li className="cursor-pointer hover:text-gray-600">New Arrivals</li>
          <li className="cursor-pointer hover:text-gray-600">Brands</li>
        </ul>

        {/* Search Bar */}
        <div className="flex items-center gap-3 bg-gray-100 px-4 py-2.5 rounded-full w-96">
          <span className="text-gray-400">🔍</span>
          <input
            type="text"
            placeholder="Search for products..."
            className="bg-transparent outline-none text-sm w-full"
          />
        </div>

        {/* Icons */}
        <div className="flex items-center gap-4 text-2xl">
          <button className="hover:text-gray-600">🛒</button>
          <button className="hover:text-gray-600">👤</button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;





/*
import React from 'react';

// --- TYPE DEFINITIONS ---
export type Page = 'home' | 'cart';

interface NavbarProps {
  cartItemCount: number;
  onNavigate: (page: Page) => void;
}

// --- INLINE SVG COMPONENTS ---
const IconSearch = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
);

const IconShoppingCart = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
);

const IconUser = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
);

const IconChevronDown = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
);

const Navbar: React.FC<NavbarProps> = ({ cartItemCount, onNavigate }) => {
  return (
    <header className="w-full bg-white sticky top-0 z-50">
      {/* Top Banner}
      <div className="bg-black text-white text-xs py-2 text-center font-light">
          Sign up and get 20% off to your first order. <a href="#" className="underline font-medium ml-1">Sign Up Now</a>
      </div>

      <nav className="w-full px-8 py-4 flex items-center justify-between border-b bg-white">
        {/* Logo }
        <h1 
          className="text-3xl font-black tracking-tighter cursor-pointer" 
          onClick={() => onNavigate('home')}
        >
          SHOP.CO
        </h1>

        {/* Menu Links }
        <ul className="hidden md:flex gap-8 text-black font-normal items-center">
          <li className="cursor-pointer hover:text-gray-600 flex items-center gap-1">
              Shop <IconChevronDown />
          </li>
          <li className="cursor-pointer hover:text-gray-600">On Sale</li>
          <li className="cursor-pointer hover:text-gray-600">New Arrivals</li>
          <li className="cursor-pointer hover:text-gray-600">Brands</li>
        </ul>

        {/* Search + Icons}
        <div className="flex items-center gap-4 flex-grow max-w-xl ml-8">
          <div className="bg-[#F0F0F0] px-4 py-2.5 rounded-full hidden md:flex items-center gap-2 w-full">
            <div className="text-gray-400">
              <IconSearch />
            </div>
            <input
              type="text"
              placeholder="Search for products..."
              className="bg-transparent outline-none text-sm w-full"
            />
          </div>

          <div className="flex items-center gap-3 ml-2">
              <div className="relative cursor-pointer" onClick={() => onNavigate('cart')}>
                  <IconShoppingCart />
                  {cartItemCount > 0 && (
                      <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                          {cartItemCount}
                      </span>
                  )}
              </div>
              <div className="cursor-pointer text-black">
                  <IconUser />
              </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

*/