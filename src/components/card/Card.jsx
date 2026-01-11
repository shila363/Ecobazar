
import React, { useState } from "react";

const Card = () => {
  // 3rd card default active thakbe (Secure Payment)
  const [hoverIndex, setHoverIndex] = useState(3);

  const features = [
    {
      id: 1,
      title: "Free Shipping",
      desc: "Free shipping with discount",
      icon: "/images/delivery-truck 1.png",
    },
    {
      id: 2,
      title: "Great Support 24/7",
      desc: "Instant access to Contact",
      icon: "/images/Vector.png",
    },
    {
      id: 3,
      title: "100% Secure Payment",
      desc: "We ensure your money is save",
      icon: "/images/shopping-bag.png",
    },
    {
      id: 4,
      title: "Money-Back Guarantee",
      desc: "30 days money-back",
      icon: "/images/package.png",
    },
  ];

  return (
    <div className="w-full bg-white border-b border-gray-100 shadow-sm relative z-10">
      <div className="container mx-auto px-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item) => (
            <div
              key={item.id}
              onMouseEnter={() => setHoverIndex(item.id)}
              className="flex flex-col items-center text-center py-12 px-4 cursor-pointer relative group transition-all duration-300"
            >
              {/* Icon Circle */}
              <div
                className={`w-16 h-16 flex items-center justify-center rounded-full mb-5 transition-all duration-500
                ${hoverIndex === item.id ? 'bg-[#00B207] shadow-lg shadow-green-100' : 'bg-[#EDF2EE]'}`}
              >
                <img
                  src={item.icon}
                  alt={item.title}
                  className={`w-8 h-8 transition-all duration-500 
                  ${hoverIndex === item.id ? 'brightness-0 invert' : ''}`}
                />
              </div>

              {/* Text */}
              <h3 className="font-poppins font-semibold text-[18px] text-gray-900 mb-2">
                {item.title}
              </h3>
              <p className="font-poppins text-[14px] text-gray-400">
                {item.desc}
              </p>

              {/* Bottom Border Line */}
              <div
                className={`absolute bottom-0 left-0 w-full h-[3px] bg-[#00B207] transition-all duration-500 ease-in-out
                ${hoverIndex === item.id ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'}`}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Card;