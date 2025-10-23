import React, { useState } from "react";

const faqData = [
  {
    question: "What materials do you supply?",
    answer:
      "We provide a comprehensive range of high-quality construction materials, including sand, gravel, cement, aggregates, TMT bars, bricks, plywood, and decorative rocks, suitable for both residential and commercial projects.",
  },
  {
    question: "How can I place an order?",
    answer:
      "Orders can be placed conveniently via our online contact form, by calling our office directly, or by visiting our headquarters. Our team ensures prompt confirmation and support for all orders.",
  },
  {
    question: "Do you deliver to different cities?",
    answer:
      "Yes, we offer reliable delivery services across multiple regions. Delivery schedules and availability depend on the destination, so we recommend contacting our team to confirm details for your location.",
  },
  {
    question: "What are your working hours?",
    answer:
      "Our office operates from Monday to Saturday, between 9 AM and 6 PM. For urgent inquiries or assistance outside these hours, please reach out via our online contact form or email.",
  },
  {
    question: "Do you offer custom orders?",
    answer:
      "Absolutely. We cater to custom orders tailored to your project specifications. Our team will guide you on material selection, quantities, and delivery options to meet your requirements efficiently.",
  },
];

function Faq() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section
      className="relative w-full py-16 sm:py-20 lg:py-28 px-6 sm:px-10 lg:px-16 
      bg-[url('https://i.pinimg.com/736x/7d/c4/90/7dc4903369fd551b622ac3b686cddea1.jpg')] 
      bg-repeat bg-center bg-fixed"
    >
      {/* Darker Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/80 to-white/90"></div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 relative">
        {/* Title */}
        <div className="md:w-1/3 flex flex-col justify-center text-center md:text-left">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 md:mb-0 drop-shadow-lg">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-800 text-sm sm:text-base md:text-lg mt-2">
            Find answers to the most common questions about RawEdge Materials
            and our services.
          </p>
        </div>

        {/* FAQ List */}
        <div className="md:w-2/3 flex flex-col gap-4">
          {faqData.map((item, index) => (
            <div
              key={index}
              className={`border-l-4 rounded-xl shadow-md overflow-hidden transition-all duration-500
                ${
                  activeIndex === index
                    ? "border-indigo-500 bg-white"
                    : "border-gray-300 bg-white/70"
                }
                hover:shadow-lg`}
            >
              <button
                className="w-full px-6 py-4 flex justify-between items-center focus:outline-none group"
                onClick={() => toggleFaq(index)}
              >
                <span className="font-semibold text-gray-900 text-sm sm:text-base md:text-lg group-hover:text-indigo-600">
                  {item.question}
                </span>
                <span
                  className={`text-indigo-600 text-2xl font-bold transition-transform duration-300
                    ${activeIndex === index ? "rotate-45" : "rotate-0"}`}
                >
                  +
                </span>
              </button>

              <div
                className={`px-6 pb-4 text-gray-800 text-sm sm:text-base md:text-base transition-all duration-500 ease-in-out
                  ${
                    activeIndex === index
                      ? "max-h-96 opacity-100"
                      : "max-h-0 opacity-0 overflow-hidden"
                  }`}
              >
                {item.answer}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Faq;
