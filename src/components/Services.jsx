import React from "react";

function Services() {
  const services = [
    {
      name: "Our Products",
      img: "https://cdn-icons-png.flaticon.com/128/9752/9752133.png",
      desc: "Fast and reliable delivery of all your construction materials.",
    },
    {
      name: "We Deliver",
      img: "https://cdn-icons-png.flaticon.com/128/8581/8581325.png",
      desc: "Prompt service for all projects, large or small.",
    },
    {
      name: "Custom Orders",
      img: "https://cdn-icons-png.flaticon.com/128/5867/5867466.png",
      desc: "Tailored material orders to fit your project needs.",
    },
    {
      name: "Quality Control",
      img: "https://cdn-icons-png.flaticon.com/128/19015/19015210.png",
      desc: "Professional support ensures smooth operations on site.",
    },
    {
      name: "Building Community",
      img: "https://cdn-icons-png.flaticon.com/128/8088/8088864.png",
      desc: "Giving back through product donations and equipment usage.",
    },
    {
      name: "Local",
      img: "https://cdn-icons-png.flaticon.com/128/19015/19015219.png",
      desc: "Proudly serving our community locally.",
    },
  ];

  return (
    <section
      id="services"
      className="w-full py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-12 bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200"
    >
      <div className="max-w-7xl mx-auto text-center">
        {/* Section Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-800 mb-10 drop-shadow-md">
          Our Services
        </h1>

        {/* Services Grid */}
        <div className="grid gap-6 sm:gap-8 md:gap-10 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md hover:shadow-2xl p-6 flex flex-col items-center text-center transform hover:-translate-y-2 hover:scale-105 transition-all duration-300"
            >
              {/* Icon */}
              <div className="bg-gradient-to-tr from-gray-100 to-gray-200 p-6 rounded-full mb-5 flex items-center justify-center shadow-inner transition-transform duration-300 hover:rotate-6">
                <img
                  src={service.img}
                  alt={service.name}
                  className="w-16 h-16 sm:w-20 sm:h-20 object-contain"
                />
              </div>

              {/* Service Name */}
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3">
                {service.name}
              </h2>

              {/* Description */}
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
