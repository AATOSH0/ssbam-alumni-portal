import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  FaUniversity,
  FaUserGraduate,
  FaImages,
  FaComments,
  FaBars,
  FaTimes,
} from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const activeClass =
    "text-[#FFB22C] border-b-2 border-[#FFB22C] flex items-center space-x-2 font-medium";
  const inactiveClass =
    "text-gray-300 hover:text-[#FFB22C] transition flex items-center space-x-2 font-medium";

  return (
    <nav className="bg-[#1f1f1f] border-b border-[#854836] shadow-md lg:px-30">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Left: College Logo & Name */}
          <NavLink to="/" className="flex items-center space-x-2">
            {/* <FaUniversity className="text-[#FFB22C] text-2xl" /> */}
            <img
              className="text-[#FFB22C] text-2xl w-10 h-10 rounded-full"
              src="/college-logo.png"
              alt=""
            />
            <h1 className="text-2xl font-bold text-[#FFB22C]">SSBAM</h1>
          </NavLink>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <NavLink
              to="/alumni"
              className={({ isActive }) =>
                isActive ? activeClass : inactiveClass
              }
            >
              <FaUserGraduate className="text-lg" />
              <span>Alumni List</span>
            </NavLink>
            <NavLink
              to="/gallery"
              className={({ isActive }) =>
                isActive ? activeClass : inactiveClass
              }
            >
              <FaImages className="text-lg" />
              <span>Gallery</span>
            </NavLink>
            <NavLink
              to="/chat"
              className={({ isActive }) =>
                isActive
                  ? "px-4 py-2 rounded-md font-medium bg-[#FFB22C] text-[#1f1f1f] flex items-center space-x-2"
                  : "px-4 py-2 rounded-md font-medium bg-[#FFB22C] text-[#1f1f1f] hover:bg-[#e0a720] transition flex items-center space-x-2"
              }
            >
              <FaComments className="text-lg" />
              <span>Chat</span>
            </NavLink>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-[#FFB22C] focus:outline-none"
            >
              {isOpen ? (
                <FaTimes className="text-2xl" />
              ) : (
                <FaBars className="text-2xl" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu (Dropdown) */}
        <div
          className={`md:hidden flex flex-col items-center space-y-4 py-4 transition-transform duration-300 ${
            isOpen
              ? "opacity-100 transform translate-y-0"
              : "opacity-0 -translate-y-10 hidden"
          }`}
        >
          <NavLink
            to="/alumni"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              isActive ? activeClass : inactiveClass
            }
          >
            <FaUserGraduate className="text-lg" />
            <span>Alumni List</span>
          </NavLink>
          <NavLink
            to="/gallery"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              isActive ? activeClass : inactiveClass
            }
          >
            <FaImages className="text-lg" />
            <span>Gallery</span>
          </NavLink>
          <NavLink
            to="/chat"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              isActive
                ? "px-4 py-2 rounded-md font-medium bg-[#FFB22C] text-[#1f1f1f] flex items-center space-x-2"
                : "px-4 py-2 rounded-md font-medium bg-[#FFB22C] text-[#1f1f1f] hover:bg-[#e0a720] transition flex items-center space-x-2"
            }
          >
            <FaComments className="text-lg" />
            <span>Chat</span>
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
