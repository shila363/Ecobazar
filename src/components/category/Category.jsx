import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay, Pagination } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Swiper এর স্টাইল
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const Category = () => {
  const categories = [
    { id: 1, name: 'Vegetables', count: 165, img: '/images/Vegetable.png' },
    { id: 2, name: 'Fresh Fruit', count: 137, img: '/images/fruits 1.png' },
    { id: 3, name: 'River Fish', count: 34, img: '/images/fish 1.png' },
    { id: 4, name: 'Meat', count: 165, img: '/images/meat 1.png' },
    { id: 5, name: 'Water and Drinks', count: 48, img: '/images/soft-drink 1.png' },
    { id: 6, name: 'Snacks', count: 165, img: '/images/snacks 1.png' },
    { id: 7, name: 'River Fish', count: 120, img: '/images/fish 1.png' },
  ];

  // কার্ডের ডিজাইন আলাদা ফাংশনে নিয়ে আসা হয়েছে যাতে কোড রিপিট না হয়
  const CategoryCard = ({ item }) => (
    <div className="group cursor-pointer bg-white border border-gray-100 rounded-2xl p-8 text-center transition-all duration-500 hover:border-green-500 hover:shadow-[0_10px_30px_rgba(0,0,0,0.05)] hover:-translate-y-2 h-full">
      <div className="mb-6 flex justify-center items-center h-24">
        <img 
          src={item.img} 
          alt={item.name} 
          className="max-h-full object-contain transform group-hover:scale-110 transition-transform duration-500" 
        />
      </div>
      <h3 className="text-[#1A1A1A] font-bold text-lg mb-1 group-hover:text-green-600 transition-colors">
        {item.name}
      </h3>
      <p className="text-gray-400 text-sm">{item.count} Products</p>
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-16 relative">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-[#1A1A1A] mb-3">Top Category</h2>
        <div className="flex justify-center items-center gap-1">
          <div className="w-12 h-[3px] bg-green-500 rounded-full"></div>
          <div className="w-2 h-[3px] bg-green-200 rounded-full"></div>
        </div>
      </div>

      {/* --- মোবাইল ভিউ: গ্রিড (md ব্রেকপয়েন্টের নিচে স্লাইডার হাইড থাকবে) --- */}
      <div className="grid grid-cols-1 gap-6 md:hidden">
        {categories.map((item) => (
          <CategoryCard key={item.id} item={item} />
        ))}
      </div>

      {/* --- বড় ডিভাইস ভিউ: সোয়াইপার স্লাইডার (md ব্রেকপয়েন্টের নিচে এটি হাইড থাকবে) --- */}
      <div className="hidden md:block relative px-10">
        <Swiper
          modules={[Navigation, Autoplay, Pagination]}
          spaceBetween={24}
          slidesPerView={6}
          loop={true}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          navigation={{
            nextEl: '.swiper-button-next-custom',
            prevEl: '.swiper-button-prev-custom',
          }}
          className="mySwiper"
        >
          {categories.map((item) => (
            <SwiperSlide key={item.id}>
              <CategoryCard item={item} />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* নেভিগেশন বাটন */}
        <button className="swiper-button-prev-custom absolute left-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white border border-gray-100 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 hover:text-white transition-all">
          <ChevronLeft size={20} />
        </button>
        <button className="swiper-button-next-custom absolute right-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white border border-gray-100 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 hover:text-white transition-all">
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default Category;