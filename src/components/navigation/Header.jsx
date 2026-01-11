import React from 'react'
import { FiMapPin } from "react-icons/fi";
import Select from "../../utills/Select";

const Header = () => {
    let language = ["Bng", "Eng", "Arb"];
    let currency = ["USD", "BDT", "INR"];
  return (
    <div className="bg-gren-gray-scale-50">
    <div className="hidden container mx-auto lg:visible lg:flex justify-between item-center px-5 py-3 bg-gren-gray-scale-50">
       <div className="flex items-center gap-1">
        <span className="text-gren-gray-scale-700"><FiMapPin /></span>
        <p className="font-Poppinc text-[12px] text-gren-gray-scale-700">Store Location: Lincoln- 344, Illinois, Chicago, USA</p>
        </div>
    <div className="flex gap-3">
        <Select lan={language} />
        <Select lan={currency} />
    </div>
    </div>
    </div>
  )
}

export default Header;