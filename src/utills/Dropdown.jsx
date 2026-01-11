import React from "react";
import { Link } from "react-router-dom";
import { IoIosArrowDown } from "react-icons/io";

const Dropdown = () => {
  const menuItems = [
    { id: 1, title: "Home", path: "/home" },
    {
      id: 2,
      title: "Shop",
      path: "/shop",
      children: [
        { id: 1, title: "Sub Menu 1", path: "/one" },
        { id: 2, title: "Sub Menu 2", path: "/two" },
      ],
    },
    { id: 3, title: "Pages", path: "/pages" },
    { id: 4, title: "Blog", path: "/blog" },
    { id: 5, title: "About Us", path: "/about-us" },
  ];

  return (
    <div>
      <ul className="flex flex-col lg:flex-row gap-5">
        {menuItems.map((menu) => (
          <li key={menu.id} className="relative group">
            {/* Main Menu */}
            <Link
              to={menu.path}
              className={`flex items-center gap-1 text-[14px] font-[500] text-gray-scale-gray---500 font-Poppins  
              ${menu.title === "Home" ? "!text-black" : "text-gray-scale-gray---500"}`}
            >
              {menu.title}

              {/* Arrow icon (About Us বাদ) */}
              {menu.title !== "About Us" && (
                <span className="mt-1 transition-transform duration-200 group-hover:rotate-180">
                  <IoIosArrowDown />
                </span>
              )}
            </Link>

            {/* Dropdown (শুধু যাদের children আছে) */}
            {menu.children && (
              <ul className="absolute left-0 mt-5 invisible opacity-0 group-hover:visible group-hover:opacity-100 group-hover:mt-3 
              transition-all duration-200 bg-white shadow-lg rounde">
                {menu.children.map((submenu) => (
                  <li
                    key={submenu.id}
                    className="px-5 py-2 text-[14px] font-[500] text-gray-scale-gray---500 hover:text-white font-Poppins hover:bg-gray-scale-gray---500 whitespace-nowrap"
                  >
                    <Link to={submenu.path}>{submenu.title}</Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Dropdown;



