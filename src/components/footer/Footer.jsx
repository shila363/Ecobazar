import React from 'react';
import { FaFacebookF, FaTwitter, FaPinterestP, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  // Instagram images placeholder
  const instaPics = [
    "https://images.unsplash.com/photo-1542838132-92c53300491e?w=150&h=150&fit=crop",
    "https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=150&h=150&fit=crop",
    "https://images.unsplash.com/photo-1583258292688-d0213dc5a3a8?w=150&h=150&fit=crop",
    "https://images.unsplash.com/photo-1518843875459-f738682238a6?w=150&h=150&fit=crop",
    "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?w=150&h=150&fit=crop",
    "https://images.unsplash.com/photo-1510627498534-cf7e9002facc?w=150&h=150&fit=crop",
    "https://images.unsplash.com/photo-1597362860722-39e62fc41edb?w=150&h=150&fit=crop",
    "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=150&h=150&fit=crop",
  ];

  return (
    <footer className="w-full bg-[#f7f8f7] font-sans">
      
      {/* 1. Newsletter Section */}
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col lg:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          {/* Ecobazar আসল লোগো এখানে রিপ্লেস করা হয়েছে */}
          <img 
            src="/images/Logo.png" 
            alt="Ecobazar Logo" 
            className="max-w-[160px] h-auto" 
          />
        </div>

        <div className="text-center lg:text-left flex-1 lg:ml-20">
          <h3 className="text-xl font-bold text-[#1a1a1a]">Subcribe our Newsletter</h3>
          <p className="text-[#999999] text-sm">Pellentesque eu nibh eget mauris congue mattis mattis.</p>
        </div>

        <div className="w-full lg:w-auto flex flex-col sm:flex-row gap-0 overflow-hidden rounded-full border border-gray-200">
          <input 
            type="email" 
            placeholder="Your email address" 
            className="flex-1 px-6 py-3 outline-none text-sm w-full lg:w-80"
          />
          <button className="bg-[#00b207] hover:bg-[#008a05] text-white px-8 py-3 font-semibold transition-all">
            Subscribe
          </button>
        </div>
      </div>

      {/* 2. Dark Green Main Footer */}
      <div className="bg-[#002603] text-[#999999] pt-20 pb-10 px-6 relative overflow-hidden">
        
        {/* Decorative Background Elements */}
        <div className="absolute inset-0 opacity-5 pointer-events-none select-none flex justify-between items-center px-10">
            <span className="text-[200px]">🥦</span>
            <span className="text-[200px]">🍅</span>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-12 mb-20">
            
            {/* Column 1: About */}
            <div className="col-span-1">
              <h3 className="text-white text-lg font-bold mb-6">About Shopery</h3>
              <p className="text-sm leading-relaxed mb-6">
                Morbi cursus porttitor enim lobortis molestie. Duis gravida turpis dui, eget bibendum magna congue nec.
              </p>
              <div className="flex flex-wrap items-center gap-3 text-white">
                <span className="border-b-2 border-[#00b207] font-medium">(219) 555-0114</span>
                <span className="text-gray-500">or</span>
                <span className="border-b-2 border-[#00b207] font-medium">Proxy@gmail.com</span>
              </div>
            </div>

            {/* Column 2: My Account */}
            <div>
              <h3 className="text-white text-lg font-bold mb-6">My Account</h3>
              <ul className="space-y-4 text-sm">
                <li className="hover:text-white cursor-pointer transition">My Account</li>
                <li className="hover:text-white cursor-pointer transition">Order History</li>
                <li className="text-white flex items-center gap-2 font-medium">
                  <span className="w-1.5 h-4 bg-[#00b207]"></span> Shoping Cart
                </li>
                <li className="hover:text-white cursor-pointer transition">Wishlist</li>
                <li className="hover:text-white cursor-pointer transition">Settings</li>
              </ul>
            </div>

            {/* Column 3: Helps */}
            <div>
              <h3 className="text-white text-lg font-bold mb-6">Helps</h3>
              <ul className="space-y-4 text-sm">
                <li className="hover:text-white cursor-pointer transition">Contact</li>
                <li className="hover:text-white cursor-pointer transition">Faqs</li>
                <li className="hover:text-white cursor-pointer transition">Terms & Condition</li>
                <li className="hover:text-white cursor-pointer transition">Privacy Policy</li>
              </ul>
            </div>

            {/* Column 4: Proxy */}
            <div>
              <h3 className="text-white text-lg font-bold mb-6">Proxy</h3>
              <ul className="space-y-4 text-sm">
                <li className="hover:text-white cursor-pointer transition">About</li>
                <li className="hover:text-white cursor-pointer transition">Shop</li>
                <li className="hover:text-white cursor-pointer transition">Product</li>
                <li className="hover:text-white cursor-pointer transition">Products Details</li>
                <li className="hover:text-white cursor-pointer transition">Track Order</li>
              </ul>
            </div>

            {/* Column 5: Instagram */}
            <div>
              <h3 className="text-white text-lg font-bold mb-6">Instagram</h3>
              <div className="grid grid-cols-4 gap-2">
                {instaPics.map((src, index) => (
                  <div key={index} className="aspect-square rounded-md overflow-hidden group">
                    <img 
                      src={src} 
                      alt={`Instagram ${index + 1}`} 
                      className="w-full h-full object-cover group-hover:scale-125 transition duration-500"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 3. Bottom Footer Section */}
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
            
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 flex items-center justify-center bg-[#00b207] text-white rounded-full cursor-pointer hover:bg-white hover:text-[#00b207] transition duration-300">
                <FaFacebookF />
              </div>
              {[FaTwitter, FaPinterestP, FaInstagram].map((Icon, idx) => (
                <div key={idx} className="w-10 h-10 flex items-center justify-center text-white hover:bg-white hover:text-black rounded-full cursor-pointer transition duration-300">
                  <Icon />
                </div>
              ))}
            </div>

            <p className="text-sm text-[#808080]">
              Ecobazar eCommerce © 2021. All Rights Reserved
            </p>

            {/* Payment Logos */}
            <div className="flex flex-wrap items-center gap-3 grayscale hover:grayscale-0 transition duration-500 opacity-80">
                <img src="https://img.icons8.com/color/48/apple-pay.png" alt="apple pay" className="h-6" />
                <img src="https://img.icons8.com/color/48/visa.png" alt="visa" className="h-6" />
                <img src="https://img.icons8.com/color/48/mastercard.png" alt="mastercard" className="h-6" />
                <img src="https://img.icons8.com/color/48/discover.png" alt="discover" className="h-6" />
                <div className="border border-gray-700 px-2 py-1 rounded text-[10px] text-white">Secure Payment</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;






