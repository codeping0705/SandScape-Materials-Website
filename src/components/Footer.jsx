import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-12 sm:py-16 px-4 sm:px-6 md:px-12 bg-cover bg-center" style={{ backgroundImage: "url('https://media.istockphoto.com/id/1659426719/video/escavators-and-dumper-trucks-work-at-night-digging-and-transporting-gold-ore-from-open-mine.avif?s=640x640&k=20&c=c94YDvqHe0zJKORCOW05rSClW4pl8SBUhCGUxE9LUjE=')" }}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
        {/* About Section */}
        <div className="text-center md:text-left">
          <h2 className="text-xl sm:text-2xl md:text-2xl font-bold mb-3 sm:mb-4">
            🚚 SandScape Materials
          </h2>
          <p className="text-xs sm:text-sm md:text-base leading-relaxed text-gray-300">
            Supplying quality raw materials for construction projects across the
            state. Reliable, timely, and trusted for over 6+ years.
          </p>
          {/* Social Icons */}
          <div className="flex justify-center md:justify-start space-x-4 mt-4 sm:mt-6">
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-indigo-500 transition-colors duration-300"
            >
              <img
                src="https://cdn-icons-png.flaticon.com/128/733/733547.png"
                alt="Facebook"
                className="w-5 h-5 sm:w-6 sm:h-6"
              />
            </a>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-pink-500 transition-colors duration-300"
            >
              <img
                src="https://cdn-icons-png.flaticon.com/128/2111/2111463.png"
                alt="Instagram"
                className="w-5 h-5 sm:w-6 sm:h-6"
              />
            </a>
             <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-indigo-500 transition-colors duration-300"
            >
              <img
                src="https://cdn-icons-png.flaticon.com/128/3536/3536505.png"
                alt="Linkedin"
                className="w-5 h-5 sm:w-6 sm:h-6"
              />
            </a>
             <a
              href="https://www.whatsapp.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-indigo-500 transition-colors duration-300"
            >
              <img
                src="https://cdn-icons-png.flaticon.com/128/3536/3536445.png"
                alt="whatsapp"
                className="w-5 h-5 sm:w-6 sm:h-6"
              />
            </a>
          </div>
        </div>

        {/* Links Section */}
        <div className="text-center md:text-left">
          <h2 className="text-xl sm:text-2xl md:text-2xl font-bold mb-3 sm:mb-4">
            Quick Links
          </h2>
          <ul className="space-y-2 sm:space-y-3 text-gray-300 text-sm sm:text-base">
            <li>
              <a
                href="#"
                className="hover:text-indigo-500 transition-colors duration-300"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-indigo-500 transition-colors duration-300"
              >
                Products
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-indigo-500 transition-colors duration-300"
              >
                Pricing
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-indigo-500 transition-colors duration-300"
              >
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Section */}
        <div className="text-center md:text-left">
          <h2 className="text-xl sm:text-2xl md:text-2xl font-bold mb-3 sm:mb-4">
            Contact Us
          </h2>
          <ul className="space-y-1 sm:space-y-2 text-gray-300 text-xs sm:text-sm">
            <li>📞 +91 12345678</li>
            <li>✉️ SandScape@gmail.com</li>
            <li>🏢 SandScape Materials Office,Jamshedpur,Jharkhand,India</li>
          </ul>
        </div>
      </div>

      <div className="mt-8 sm:mt-12 text-center text-gray-50 text-md sm:text-lg border-t border-gray-700 pt-4 sm:pt-6">
        &copy; {new Date().getFullYear()} SandScape Materials. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
