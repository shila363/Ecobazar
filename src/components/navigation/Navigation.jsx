import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from './Header';
import Dropdown from '../../utills/Dropdown';
import { FiPhoneCall } from "react-icons/fi";
import { CiSearch, CiHeart } from "react-icons/ci";
import { BsHandbag } from "react-icons/bs";
import { FaRegUser } from "react-icons/fa";
import { CgMenuRight } from "react-icons/cg";
import { IoCloseSharp } from "react-icons/io5";

const Navigation = () => {
  const navigate = useNavigate();
  const [toggle, setToggle] = useState(false); // Mobile sidebar toggle state

  // সাইডবার ওপেন থাকলে পেছনের স্ক্রল বন্ধ রাখার জন্য
  useEffect(() => {
    if (toggle) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [toggle]);

  const toggleHandler = () => {
    setToggle(!toggle);
  };

  const goToSearch = () => {
    navigate("/search");
  };

  return (
    <div className="relative">
      <Header />

      <div className="container mx-auto py-[15px]">
        <div className="grid grid-cols-2 lg:grid-cols-3 items-center px-4 md:px-0">

          {/* Left - Dropdown (Desktop only) */}
          <div className="col-span-1 hidden lg:flex items-center relative z-10">
            <Dropdown />
          </div>

          {/* Logo (Desktop Main Header) */}
          <div className="col-span-1 flex justify-start lg:justify-center">
            <img
              src="/images/Logo.png"
              className="max-w-[130px]"               
              alt="Logo"
            />
          </div>

          {/* Right - Icons (Desktop only) */}
          <div className="col-span-1 hidden lg:flex gap-2 justify-end items-center">
            <span className="text-xl"><FiPhoneCall /></span>
            <span className="font-medium">(219) 555-0114</span>

            <ul className="flex items-center gap-5 ml-6">
              <li className="text-2xl cursor-pointer" onClick={goToSearch}>
                <CiSearch />
              </li>
              <li className="text-2xl cursor-pointer"><CiHeart /></li>
              <li className="text-xl relative cursor-pointer">
                <BsHandbag />
                <span className="absolute -top-1 -right-2 text-[10px] bg-green-600 w-4 h-4 flex items-center justify-center rounded-full text-white">2</span>                                    
              </li>
              <li className="text-xl cursor-pointer"><FaRegUser /></li>
            </ul>
          </div>

          {/* Mobile Menu Icon */}
          <div onClick={toggleHandler} className="flex justify-end lg:hidden">
            <CgMenuRight className="cursor-pointer text-3xl text-gray-800" />
          </div>
        </div>

        {/* --- MOBILE OVERLAY (কালো এবং ঝাপসা অংশ) --- */}
        {toggle && (
          <div 
            onClick={toggleHandler} 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[998] lg:hidden transition-opacity duration-300"
          ></div>
        )}

        {/* --- MOBILE SIDEBAR --- */}
        <div className={`fixed top-0 left-0 z-[999] h-screen bg-green-50 max-w-[300px] w-[85%] px-6 py-6 
          transform transition-transform duration-300 ease-in-out shadow-2xl lg:hidden flex flex-col
          ${toggle ? "translate-x-0" : "-translate-x-full"}`}>
          
          {/* Sidebar Header: Logo and Close Button */}
          <div className="flex items-center justify-between mb-8">
              {/* ছোট ডিভাইসের জন্য লোগো বড় করা হয়েছে */}
              <img
                src="/images/Logo.png"
                className="h-10 w-auto object-contain" 
                alt="Ecobazar Logo"
              />

              {/* Close Button */}
              <span 
                onClick={toggleHandler}
                className="w-10 h-10 bg-white shadow-md flex items-center justify-center rounded-full cursor-pointer">       
                <IoCloseSharp className="text-2xl text-gray-700" />
              </span>
          </div>
          
          {/* Sidebar Content */}
          <div className="flex-1 overflow-y-auto pb-10 mobile-sidebar-menu">
              <Dropdown />
          </div>
        </div>

      </div>
    </div>
  );
};

export default Navigation;