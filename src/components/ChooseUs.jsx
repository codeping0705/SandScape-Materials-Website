import React from "react";
import { motion } from "framer-motion";

function ChooseUs() {
  const features = [
    {
      title: "Within 12 Hours Instant Delivery",
      desc: "Within 12 hours of placing the order, you get your material delivered to your site.",
      img: "https://cdn-icons-png.flaticon.com/128/850/850960.png",
    },
    {
      title: "6+ Years of Experience",
      desc: "Our team is one of the most experienced in the construction material supply industry.",
      img: "https://cdn-icons-png.flaticon.com/128/18096/18096854.png",
    },
    {
      title: "1000+ Happy Clients",
      desc: "We have served more than 1000 clients for their construction material needs.",
      img: "https://cdn-icons-png.flaticon.com/128/9792/9792988.png",
    },
  ];

  return (
    <section
      className="relative w-full py-16 sm:py-20 lg:py-28 px-6 sm:px-10 lg:px-16 
      bg-[url('https://i.pinimg.com/736x/81/93/1f/81931f8171bc8c9b84a99cc908db40f4.jpg')] 
      bg-repeat bg-center bg-fixed"
    >
      {/* Gradient overlay for better readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/80 to-white/90"></div>

      <div className="relative max-w-7xl mx-auto text-center">
        {/* Heading */}
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-gray-800 mb-6 drop-shadow-lg">
          Why Choose Us!
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-3xl mx-auto mb-8 leading-relaxed">
          Our main strength is our commitment to provide you the best quality
          materials in the shortest time possible. Equipped with infrastructure
          and workforce, we deliver your order within 12 hours.
        </p>
        <h2 className="inline-block bg-gradient-to-r from-indigo-200 to-purple-200 text-indigo-800 font-bold text-lg sm:text-2xl md:text-3xl mb-8 px-6 py-3 rounded-xl shadow-md">
          More than 84% of our Revenues is from Repeat Clients.
        </h2>
        <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-3xl mx-auto mb-16 leading-relaxed">
          You can be assured of best-in-class customer service. Our team is
          experienced in handling materials and trained in customer care.
        </p>

        {/* Features Row */}
        <div className="flex flex-wrap justify-center gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="bg-white/10 backdrop-blur-md border border-white/40 
                 p-6 sm:p-8 rounded-3xl shadow-lg hover:shadow-2xl 
                 transition-all duration-300 w-72 sm:w-80"
              whileHover={{ scale: 1.07, y: -8 }}
            >
              <div className="flex justify-center mb-6">
                <motion.img
                  src={feature.img}
                  alt={feature.title}
                  className="w-20 h-20 sm:w-24 sm:h-24 object-contain"
                  whileHover={{ rotate: 12 }}
                  transition={{ type: "spring", stiffness: 300 }}
                />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3">
                {feature.title}
              </h3>
              <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ChooseUs;
