import React from 'react'
import { FaArrowRightLong } from "react-icons/fa6";

export const Button = ({ title = "Shop now" }) => {
  return (
    <div>
    <button className="bg-branding-success flex items-center leading-0 gap-2 py-[10px] px-[40px] text-white rounded-full cursor-pointer
        hover:bg-transparent hover:outline hover:outline-branding-success hover:text-branding-success">
        {title}
        <span className="text-0"><FaArrowRightLong /></span>
    </button>
    </div>
  );
};

export default Button;