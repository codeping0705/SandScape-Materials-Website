import React from "react";

function AboutUs() {
  const highlights = [
    "Providing high-quality construction materials for over 6+ years",
    "Trusted by contractors, builders, and homeowners alike",
    "Fast and reliable delivery across the region",
    "Customer satisfaction is our top priority",
  ];

  return (
    <section
      className="relative w-full py-16 sm:py-20 lg:py-28 px-6 sm:px-10 lg:px-16 
      bg-[url('https://i.pinimg.com/736x/81/93/1f/81931f8171bc8c9b84a99cc908db40f4.jpg')] 
      bg-repeat bg-center bg-fixed"
    >
      {/* Gradient overlay for better readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/80 to-white/90"></div>
      <div className="max-w-7xl mx-auto text-center relative">
        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-12 drop-shadow-lg">
          About Us
        </h1>

        {/* Description */}
        <p className="text-gray-800 text-base sm:text-lg md:text-xl max-w-3xl mx-auto mb-8">
          At SandScape Materials, we are dedicated to providing top-quality
          construction materials that help you build durable and lasting
          structures. Our team of experts ensures that every product meets the
          highest standards of quality and reliability.
        </p>

        {/* Highlights */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap justify-center gap-6">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-indigo-100 via-indigo-200 to-indigo-300 
              text-indigo-900 p-5 sm:p-6 rounded-xl shadow-md 
              w-full sm:w-80 hover:shadow-xl transition transform hover:-translate-y-1"
            >
              <p className="text-base sm:text-lg md:text-xl font-semibold">
                {item}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutUs;
