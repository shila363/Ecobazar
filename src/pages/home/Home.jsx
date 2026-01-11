import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
// Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "./Style.css";
import { Link } from "react-router-dom";
import Button from "../../utills/Button";
import Card from "../../components/card/Card";
import Product from "../../components/product/Product";
import Category from "../../components/category/Category";
import Count from "../../components/count/Count";
import Blog from "../../components/blog/Blog";
import Pages from "../../components/pages/Pages";

const Home = () => {
  return (
    <div className="overflow-hidden">
      <Swiper
        modules={[Pagination, Navigation, Autoplay]}
        pagination={{ clickable: true }}
        navigation={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        loop={true}
        className="mySwiper banner-swiper"
      >
        {[1, 2, 3].map((item) => (
          <SwiperSlide key={item}>
            <div className="bg-[url('/images/banner.png')] bg-cover bg-center min-h-[600px] md:h-[80vh] flex items-center py-12 md:py-0">
              <div className="container mx-auto px-5">
                {/* মোবাইলে কলাম ১টি হবে এবং গ্যাপ বাড়বে */}
                <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 md:gap-10">
                  
                  {/* Banner Image: মোবাইলে উপরে থাকবে (order-1) */}
                  <div className="flex justify-center md:justify-start order-1 md:order-2">
                    <img
                      src="/images/banner_1.png"
                      alt="banner"
                      className="w-[70%] sm:w-[60%] md:w-full object-contain"
                    />
                  </div>

                  {/* Banner Text Content: মোবাইলে নিচে থাকবে (order-2) */}
                  <div className="text-center md:text-left order-2 md:order-1 flex flex-col items-center md:items-start">
                    <h4 className="font-poppins font-medium text-[12px] md:text-[14px] uppercase text-[#00B207] tracking-widest">
                      Welcome to shopery
                    </h4>

                    <h2 className="font-poppins font-semibold mt-2 md:mt-[10px] text-[32px] sm:text-[40px] md:text-[64px] lg:text-[72px] leading-[1.1] text-gray-900">
                      Fresh & Healthy <br /> Organic Food
                    </h2>

                    <h4 className="mt-4 md:mt-5 font-poppins font-normal text-[18px] md:text-[28px] leading-[120%] text-gray-900">
                      Sale up to{" "}
                      <span className="text-[#FF8A00] font-bold">
                        30% OFF
                      </span>
                    </h4>
                    
                    <p className="font-poppins text-[14px] md:text-[16px] font-normal text-gray-500 py-4 max-w-[450px]">
                      Free shipping on all your order. we deliver, you enjoy. 
                    </p>

                    <div className="mt-2 md:mt-4">
                      <Link to="/about">
                        <Button title="Shop now" />
                      </Link>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Other Sections */}
      <Card />
      <Product />
      <Category />
      <Count />
      <Blog />
      <Pages />
    </div>
  );
};

export default Home;
