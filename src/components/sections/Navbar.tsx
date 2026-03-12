import React from "react";
import { NavLink } from "react-router-dom";
import logo from "../../assets/logos/logo.svg";

const Navbar: React.FC = () => {
  return (
    <nav className="w-full py-4 px-8 flex items-center justify-between bg-white ">
      
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="w-10 h-10">
          <img src={logo} alt="Logo" className="w-full h-full" />
        </div>
      </div>

      <div className="flex items-center gap-8">
        <ul className="hidden md:flex items-center gap-8 font-medium">
          
          {/* Services */}
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                `font-semibold text-md transition-colors ${
                  isActive ? "text-amz-orange" : "text-amz-dark hover:text-amz-orange"
                }`
              }
            >
              Services
            </NavLink>
          </li>

          {/* About */}
          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `font-semibold text-md transition-colors ${
                  isActive
                    ? "text-amz-orange"
                    : "text-amz-dark hover:text-amz-orange"
                }`
              }
            >
              About
            </NavLink>
          </li>

          {/* Contact */}
          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `font-semibold text-md transition-colors ${
                  isActive
                    ? "text-amz-orange"
                    : "text-amz-dark hover:text-amz-orange"
                }`
              }
            >
              Contact
            </NavLink>
          </li>

        </ul>

        <button className="btn">Book a Free Consultation</button>
      </div>
    </nav>
  );
};

export default Navbar;