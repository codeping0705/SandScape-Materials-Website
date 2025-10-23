import React, { useRef, useState } from "react";
import emailjs from "emailjs-com";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function GetinTouch() {
  const formRef = useRef();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setLoading(true);

    emailjs
      .sendForm(
        "YOUR_SERVICE_ID",   // 🟢 Replace with your EmailJS Service ID
        "YOUR_TEMPLATE_ID",  // 🟢 Replace with your EmailJS Template ID
        formRef.current,
        "YOUR_PUBLIC_KEY"    // 🟢 Replace with your EmailJS Public Key
      )
      .then(
        (result) => {
          setLoading(false);
          toast.success("✅ Message sent successfully!", {
            position: "top-right",
            autoClose: 3000,
          });
          formRef.current.reset();
        },
        (error) => {
          setLoading(false);
          toast.error("❌ Failed to send message. Please try again.", {
            position: "top-right",
            autoClose: 4000,
          });
          console.error("EmailJS Error:", error.text);
        }
      );
  };

  return (
    <section
      id="contact"
      className="w-full py-16 px-4 sm:px-6 md:px-12 bg-gradient-to-r from-gray-100 via-gray-50 to-gray-100"
    >
      {/* Toast Container */}
      <ToastContainer />

      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-800 drop-shadow-lg">
            Get in Touch
          </h2>
          <p className="text-gray-600 text-sm sm:text-base md:text-lg mt-4">
            Reach out to SandScape Materials for inquiries, orders, or support.
            Let us know your requirements and project details.
          </p>
        </div>

        {/* Layout */}
        <div className="flex flex-col md:flex-row gap-8">
          {/* Left Column */}
          <div className="md:w-1/2 w-full flex flex-col gap-6">
            {/* Map */}
            <div className="flex-1 h-[300px] sm:h-[400px] md:h-full rounded-xl overflow-hidden shadow-lg border border-gray-200">
              <iframe
                title="SandScape Materials Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.385601751603!2d86.17407247501493!3d22.80456578514288!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f5e1d8e0f379d3%3A0x89d9eb5ec2ad78b8!2sJamshedpur%2C%20Jharkhand!5e0!3m2!1sen!2sin!4v1694950000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Contact Info */}
            <div className="flex flex-col gap-4 sm:gap-6">
              {/* Office */}
              <div className="bg-gradient-to-r from-indigo-50 to-indigo-100 border border-indigo-200 rounded-3xl p-4 sm:p-6 shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 text-center">
                <div className="flex justify-center mb-3 sm:mb-4">
                  <span className="bg-indigo-200 text-indigo-700 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-xl sm:text-2xl shadow-md">
                    🏢
                  </span>
                </div>
                <p className="text-gray-700 font-semibold text-sm sm:text-lg mb-1 sm:mb-2">
                  Visit Our Office
                </p>
                <p className="text-indigo-700 font-bold text-lg sm:text-xl mb-1 sm:mb-2">
                  SandScape Materials Office
                </p>
                <p className="text-gray-600 text-xs sm:text-sm">
                  Marine Drive, Jamshedpur, Jharkhand, India. <br />
                  Open Monday to Friday, 9 AM - 6 PM
                </p>
              </div>

              {/* Call */}
              <div className="bg-gradient-to-r from-pink-50 to-pink-100 border border-pink-200 rounded-3xl p-4 sm:p-6 shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 text-center">
                <div className="flex justify-center mb-3 sm:mb-4">
                  <span className="bg-pink-200 text-pink-700 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-xl sm:text-2xl shadow-md">
                    📞
                  </span>
                </div>
                <p className="text-gray-700 font-semibold text-sm sm:text-lg mb-1 sm:mb-2">
                  You can also directly call us!
                </p>
                <p className="text-pink-700 font-bold text-lg sm:text-xl mb-1 sm:mb-2">
                  +91 7070362117
                </p>
                <p className="text-gray-600 text-xs sm:text-sm">
                  Connect to place your orders and get expert guidance.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="md:w-1/2 w-full bg-white rounded-3xl p-4 sm:p-6 md:p-8 shadow-xl border border-gray-200 flex flex-col justify-between">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-800 drop-shadow-lg mb-6">
              Email your Requirement’s
            </h2>

            <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-3 sm:gap-4">
              {[
                { id: "name", label: "Name", type: "text", placeholder: "Your Name" },
                { id: "email", label: "Email", type: "email", placeholder: "Your Email" },
                { id: "phone", label: "Phone Number", type: "tel", placeholder: "Phone Number" },
                { id: "location", label: "Site Location", type: "text", placeholder: "Site Location" },
                { id: "materials", label: "Materials Required", type: "text", placeholder: "Materials Required" },
                { id: "ton", label: "Ton Required", type: "number", placeholder: "Ton Required" },
              ].map((field) => (
                <div key={field.id} className="flex flex-col">
                  <label
                    htmlFor={field.id}
                    className="mb-1 sm:mb-2 font-medium text-gray-700 text-xs sm:text-sm"
                  >
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    name={field.id}
                    type={field.type}
                    placeholder={field.placeholder}
                    required
                    className="w-full px-3 py-2 sm:px-4 sm:py-3 rounded-lg border border-gray-300 bg-gray-50 text-gray-800 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
                  />
                </div>
              ))}

              <div className="flex flex-col">
                <label
                  htmlFor="message"
                  className="mb-1 sm:mb-2 font-medium text-gray-700 text-xs sm:text-sm"
                >
                  Message (Optional)
                </label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Your Message"
                  rows="3"
                  className="w-full px-3 py-2 sm:px-4 sm:py-3 rounded-lg border border-gray-300 bg-gray-50 text-gray-800 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`px-6 py-2 sm:px-8 sm:py-3 rounded-full text-white font-semibold shadow-lg transition duration-300 transform hover:scale-105 mt-2 text-xs sm:text-sm ${
                  loading
                    ? "bg-indigo-400 cursor-not-allowed"
                    : "bg-indigo-600 hover:bg-indigo-700"
                }`}
              >
                {loading ? "Sending..." : "Send Requirement"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default GetinTouch;
