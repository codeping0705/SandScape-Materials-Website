import React, { useState } from "react";
import { FiMenu, FiX, FiChevronDown } from "react-icons/fi";
import { Link } from "react-scroll";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState({});

  const toggleDropdown = (key) => {
    setDropdownOpen((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const closeMenu = () => setMenuOpen(false);

  const links = [
    { name: "Home", to: "home" },
    {
      name: "Products",
      to: "products",
      submenu: [
        "Sand",
        "Aggregate",
        "Decorative Rock",
        "Cement",
        "Plywoods",
        "TMT Bars",
        "Bricks",
        "Quartz Stone",
      ],
    },
    { name: "Services", to: "services" },
    { name: "Team", to: "team" },
    { name: "Delivery", to: "deliver" },
    { name: "About", to: "aboutus" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md shadow-md transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-3 flex justify-between items-center">
        {/* Brand / Logo */}
        <div className="flex items-center gap-3">
          <img
            src="https://imgproxy.attic.sh/insecure/f:webp/q:90/w:750/plain/https://attic.sh/iid006m97e7oztl4rujxgwlecmyd"
            alt="Logo"
            className="w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 object-contain"
          />
          <span className="text-gray-900 text-xl sm:text-2xl md:text-3xl font-extrabold tracking-wide">
            SandScape
          </span>
        </div>

        {/* Desktop & Tablet Menu */}
        <div className="hidden md:flex items-center space-x-4 lg:space-x-8">
          {links.map((link, idx) => (
            <div key={idx} className="relative group">
              <div className="flex items-center cursor-pointer">
                <Link
                  to={link.to}
                  smooth={true}
                  duration={600}
                  offset={-80}
                  className="text-gray-700 font-medium hover:text-indigo-600 transition text-base lg:text-lg"
                >
                  {link.name}
                </Link>
                {link.submenu && (
                  <FiChevronDown
                    className="ml-1 text-gray-600 group-hover:text-indigo-600 transition-transform duration-300 group-hover:rotate-180"
                    onClick={() => toggleDropdown(link.name.toLowerCase())}
                  />
                )}
              </div>

              {/* Dropdown */}
              {link.submenu && dropdownOpen[link.name.toLowerCase()] && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-lg z-50 animate-fadeIn">
                  {link.submenu.map((item, i) => (
                    <a
                      key={i}
                      href="#"
                      className="block px-4 py-2 text-gray-700 hover:bg-indigo-100 hover:text-indigo-600 transition rounded-md"
                    >
                      {item}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Menu"
            className="text-gray-800 text-3xl focus:outline-none"
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden fixed top-20 left-1/2 transform -translate-x-1/2 bg-white/95 backdrop-blur-md z-40 rounded-2xl shadow-lg w-11/12 max-w-sm p-5 animate-slideDown">
          {links.map((link, idx) => (
            <div key={idx} className="mb-2">
              <div className="flex items-center justify-between">
                <Link
                  to={link.to}
                  smooth={true}
                  duration={600}
                  offset={-80}
                  className="text-gray-800 font-semibold text-lg hover:text-indigo-600 transition"
                  onClick={closeMenu}
                >
                  {link.name}
                </Link>
                {link.submenu && (
                  <FiChevronDown
                    className={`cursor-pointer text-gray-600 hover:text-indigo-600 transition-transform duration-300 ${
                      dropdownOpen[link.name.toLowerCase()] ? "rotate-180" : ""
                    }`}
                    onClick={() => toggleDropdown(link.name.toLowerCase())}
                  />
                )}
              </div>

              {link.submenu && dropdownOpen[link.name.toLowerCase()] && (
                <div className="pl-4 mt-2 space-y-1">
                  {link.submenu.map((item, i) => (
                    <a
                      key={i}
                      href="#"
                      className="block text-gray-600 hover:bg-indigo-100 hover:text-indigo-600 px-2 py-1 rounded-md transition"
                      onClick={closeMenu}
                    >
                      {item}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
