import React, { useState } from "react";

function Deliver() {
  const [showAlert, setShowAlert] = useState(false);

  return (
    <section className="w-full py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-12 bg-white relative">
      <div className="max-w-5xl mx-auto text-center">
        {/* Icon */}
        <div className="flex justify-center mb-6 sm:mb-8">
          <div className="p-6 sm:p-8 transform transition-transform duration-500 hover:scale-110">
            <img
              src="https://cdn-icons-png.flaticon.com/128/8581/8581325.png"
              alt="Delivery Truck"
              className="w-16 h-16 sm:w-20 sm:h-20 md:w-28 md:h-28 animate-bounce"
            />
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-800 mb-6 drop-shadow-md">
          We Deliver!
        </h1>

        {/* Paragraphs */}
        <div className="space-y-4 sm:space-y-6 text-gray-700">
          <p className="text-sm sm:text-base md:text-lg leading-relaxed">
            At{" "}
            <span className="font-semibold text-gray-900">
              SandScape Materials
            </span>{" "}
            in{" "}
            <span className="font-semibold text-gray-900">
              Jamshedpur, Jharkhand
            </span>
            , we supply high-quality aggregates to contractors, landscapers,
            and homeowners for all kinds of projects.
          </p>

          <p className="text-sm sm:text-base md:text-lg leading-relaxed">
            By combining experience and commitment to quality,{" "}
            <span className="font-semibold text-gray-900">
              SandScape Materials
            </span>{" "}
            is trusted across{" "}
            <span className="font-semibold text-gray-900">Jamshedpur</span> and
            nearby areas.
          </p>

          <p className="text-sm sm:text-base md:text-lg leading-relaxed">
            <span className="font-semibold text-gray-900">Get in Touch:</span>{" "}
            Call us today to discover how{" "}
            <span className="font-semibold text-gray-900">
              SandScape Materials
            </span>{" "}
            can supply your project needs.
          </p>
        </div>

        {/* Button */}
        <div className="flex justify-center mt-8 sm:mt-10">
          <button
            onClick={() => setShowAlert(true)}
            className="px-6 sm:px-8 py-3 bg-blue-600 text-white font-semibold rounded-full shadow-lg hover:bg-blue-700 hover:shadow-2xl transform hover:scale-105 transition-all duration-300 text-sm sm:text-base md:text-lg"
          >
            Contact Us
          </button>
        </div>
      </div>

      {/* Alert Popup */}
      {showAlert && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50">
          <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 max-w-sm w-[90%] text-center animate-fade-in">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3">
              📞 Contact Us
            </h2>
            <p className="text-gray-600 text-sm sm:text-base mb-6">
              Thanks for reaching out!  
              Please call us at{" "}
              <span className="font-semibold text-gray-900">
                +91 1234567890
              </span>{" "}
              or email us at{" "}
              <span className="font-semibold text-gray-900">
                SandScape@gmail.com
              </span>
              .
            </p>

            <button
              onClick={() => setShowAlert(false)}
              className="px-5 py-2 bg-blue-600 text-white font-semibold rounded-full shadow-md hover:bg-blue-700 transition-all duration-300 text-sm sm:text-base"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default Deliver;
