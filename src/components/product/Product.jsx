import React, { useEffect, useRef, useState } from 'react';
import mixitup from 'mixitup';
import { ShoppingBag, Heart, Eye, Star } from 'lucide-react';

const Product = () => {
  const el = useRef(null);
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    if (el.current) {
      mixitup(el.current, {
        selectors: { target: '.mix' },
        animation: { duration: 300 }
      });
    }
  }, []);

  const filters = [
    { label: 'All', filter: 'all' },
    { label: 'Vegetable', filter: '.veg' },
    { label: 'Fruit', filter: '.fruit' },
    { label: 'Meat & Fish', filter: '.meat' },
    { label: 'View All', filter: 'all' },
  ];

  const productData = [
    { id: 1, name: 'Green Apple', price: '14.99', oldPrice: '20.99', cat: 'fruit', img: 'images/apple.png', sale: '50%' },
    { id: 2, name: 'Surjapur Mango', price: '14.99', cat: 'fruit', img: 'images/mango.png' },
    { id: 3, name: 'Red Tomatos', price: '14.99', cat: 'veg', img: 'images/tomato.png' },
    { id: 4, name: 'Fresh Cauliflower', price: '14.99', cat: 'veg', img: 'images/cauliflower.png' },
    { id: 5, name: 'Green Lettuce', price: '14.99', cat: 'veg', img: 'images/lettuce.png' },
    { id: 6, name: 'Eggplant', price: '14.99', cat: 'veg', img: 'images/eggplant.png' },
    { id: 7, name: 'Green Chilli', price: '14.99', cat: 'veg', img: 'images/chilli.png' },
    { id: 8, name: 'Eggplant', price: '14.99', cat: 'veg', img: 'images/eggplant2.png' },
  ];

  return (
    <div className="bg-[#f8fcfb] min-h-screen py-10">
      <div className='container mx-auto px-4'>
        
        {/* Title */}
        <h2 className="text-center font-bold text-3xl md:text-4xl text-gray-900 mb-8">
          Introducing Our Products
        </h2>
        
        {/* Filter Navigation - Only Clicked Item will Highlight */}
        <div className="flex justify-center items-center gap-6 md:gap-10 overflow-x-auto whitespace-nowrap pb-6 mb-10 no-scrollbar">
          {filters.map((item, index) => (
            <button 
              key={index}
              className={`text-base transition-all duration-300 relative py-1
                ${activeFilter === item.filter 
                  ? 'text-green-600 font-semibold after:content-[""] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-green-600' 
                  : 'text-gray-400 hover:text-green-500'}`}
              type="button" 
              data-filter={item.filter}
              onClick={() => setActiveFilter(item.filter)}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Product Grid with Gap */}
        <div ref={el} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {productData.map((pd) => (
            <div key={pd.id} className={`mix ${pd.cat} group bg-white rounded-xl border border-gray-100 p-6 transition-all duration-300 hover:shadow-xl hover:border-green-400 relative overflow-hidden`}>
              
              {/* Sale Tag */}
              {pd.sale && (
                <div className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-md z-10">
                  Sale {pd.sale}
                </div>
              )}

              {/* Action Buttons (Wishlist & View) */}
              <div className="absolute top-4 right-[-50px] group-hover:right-4 flex flex-col gap-2 transition-all duration-500 z-10">
                <button className="p-2.5 bg-white rounded-full shadow-md hover:bg-green-600 hover:text-white transition-colors">
                  <Heart size={18} />
                </button>
                <button className="p-2.5 bg-white rounded-full shadow-md hover:bg-green-600 hover:text-white transition-colors">
                  <Eye size={18} />
                </button>
              </div>

              {/* Product Image */}
              <div className="flex justify-center items-center h-44 mb-6">
                <img src={pd.img} alt={pd.name} className="max-h-full object-contain group-hover:scale-110 transition-transform duration-500" />
              </div>

              {/* Product Details */}
              <div className="relative">
                <h3 className="text-gray-700 text-sm font-medium mb-1 group-hover:text-green-600 transition-colors">
                  {pd.name}
                </h3>
                
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg font-bold text-gray-900">${pd.price}</span>
                  {pd.oldPrice && <span className="text-gray-400 line-through text-sm">${pd.oldPrice}</span>}
                </div>
                
                {/* Rating Stars */}
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill={i < 4 ? "currentColor" : "none"} className={i < 4 ? "" : "text-gray-200"} />
                  ))}
                </div>

                {/* Add to Cart Button */}
                <button className="absolute right-0 bottom-1 p-3 bg-gray-100 rounded-full text-gray-800 group-hover:bg-green-600 group-hover:text-white transition-all duration-300 shadow-sm">
                  <ShoppingBag size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default Product;








