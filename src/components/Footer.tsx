/** @format */

import {
  FaTwitter,
  FaFacebookF,
  FaInstagram,
  FaGithub,
  FaEnvelope,
} from "react-icons/fa";

const Footer = () => {
  const paymentMethods = [
    { src: "/Visa.png", alt: "Visa" },
    { src: "/Mastercard.png", alt: "Mastercard" },
    { src: "/Paypal.png", alt: "Paypal" },
    { src: "/APay.png", alt: "Apple Pay" },
    { src: "/GPay.png", alt: "Google Pay" },
  ];

  return (
    <footer className="bg-[#F0F0F0] pt-40 pb-10 relative mt-20">
      {/* Newsletter Section - Overlapping */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100%-48px)] max-w-[1240px] bg-black rounded-[20px] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 z-10">
        <h2 className="text-white text-3xl md:text-5xl font-black max-w-[550px] leading-tight uppercase italic">
          STAY UPTO DATE ABOUT OUR LATEST OFFERS
        </h2>
        <div className="w-full md:w-[350px] flex flex-col gap-3">
          <div className="relative">
            <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Enter your email address"
              className="w-full py-3 pl-12 pr-4 rounded-full outline-none"
            />
          </div>
          <button className="bg-white text-black font-medium py-3 rounded-full hover:bg-gray-200 transition-colors">
            Subscribe to Newsletter
          </button>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-12 pt-10">
          {/* Brand Info */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-3xl font-black mb-6">SHOP.CO</h3>
            <p className="text-gray-600 text-sm mb-6 leading-relaxed">
              We have clothes that suits your style and which you're proud to
              wear. From women to men.
            </p>
            <div className="flex gap-3">
              {[FaTwitter, FaFacebookF, FaInstagram, FaGithub].map(
                (Icon, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center bg-white hover:bg-black hover:text-white transition-all cursor-pointer"
                  >
                    <Icon size={14} />
                  </div>
                ),
              )}
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="font-bold mb-6 tracking-widest uppercase text-sm">
              Company
            </h4>
            <ul className="text-gray-500 space-y-4 text-sm">
              <li>About</li>
              <li>Features</li>
              <li>Works</li>
              <li>Career</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 tracking-widest uppercase text-sm">
              Help
            </h4>
            <ul className="text-gray-500 space-y-4 text-sm">
              <li>Customer Support</li>
              <li>Delivery Details</li>
              <li>Terms & Conditions</li>
              <li>Privacy Policy</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 tracking-widest uppercase text-sm">
              FAQ
            </h4>
            <ul className="text-gray-500 space-y-4 text-sm">
              <li>Account</li>
              <li>Manage Deliveries</li>
              <li>Orders</li>
              <li>Payments</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 tracking-widest uppercase text-sm">
              Resources
            </h4>
            <ul className="text-gray-500 space-y-4 text-sm">
              <li>Free eBooks</li>
              <li>Development Tutorial</li>
              <li>How to - Blog</li>
              <li>Youtube Playlist</li>
            </ul>
          </div>
        </div>

        <hr className="border-t border-black/10 my-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            Shop.co © 2000-2023, All Rights Reserved
          </p>

          <div className="flex gap-2">
            {paymentMethods.map((method, idx) => (
              <div
                key={idx}
                className="w-[46px] h-[30px] bg-white rounded-[5px] border border-[#D6DCE5] flex items-center justify-center p-1"
              >
                <img
                  src={method.src}
                  alt={method.alt}
                  className="max-w-full max-h-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
