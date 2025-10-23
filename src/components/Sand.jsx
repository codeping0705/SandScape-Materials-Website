import React from "react";

function Sand() {
  const sandProducts = [
    {
      name: "River Sand",
      img: "https://cdn-icons-png.flaticon.com/128/4490/4490891.png",
      desc: "Fine river sand ideal for plastering, masonry, and concrete work.",
    },
    {
      name: "M-Sand",
      img: "https://cdn-icons-png.flaticon.com/128/9921/9921011.png",
      desc: "Manufactured sand suitable for construction, eco-friendly and consistent in quality.",
    },
    {
      name: "Pit Sand",
      img: "https://cdn-icons-png.flaticon.com/128/13703/13703443.png",
      desc: "Coarse pit sand perfect for concrete and construction purposes.",
    },
  ];

  return (
    <section className="relative w-full min-h-screen py-16 px-6 md:px-12">
      {/* Sand Description */}
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-700 mb-4 drop-shadow-lg">
          Sand
        </h1>
        <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
          We provide a wide variety of high-quality sand suitable for
          construction, gardening, and landscaping. Our sand ensures durability
          and safety for all your projects, and is available in different grades
          to match your specific requirements.
        </p>
      </div>

      {/* Sand Products */}
      <div className="grid gap-10 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
        {sandProducts.map((product, index) => (
          <div
            key={index}
            className="bg-white/20 backdrop-blur-md rounded-3xl shadow-lg hover:shadow-2xl transition duration-300 p-6 flex flex-col items-center text-center border border-white/30 hover:-translate-y-2 transform"
          >
            <div className="bg-white/10 p-6 rounded-full mb-4 flex items-center justify-center">
              <img
                src={product.img}
                alt={product.name}
                className="w-24 h-24 object-contain filter grayscale hover:grayscale-0 transition duration-300"
              />
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-black mb-3">
              {product.name}
            </h2>
            <p className="text-gray-700 text-sm md:text-base leading-relaxed">
              {product.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Sand;
