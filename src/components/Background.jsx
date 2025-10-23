import React from "react";
import Bg1 from "../assets/bg1.mp4";

function Background() {
  return (
    <section className="relative w-full h-[70vh] sm:h-[70vh] md:h-[80vh] flex items-center justify-center text-center overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-12 left-0 w-full h-full object-cover brightness-110"
      >
        <source src={Bg1} type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/50"></div>

      {/* Content */}
      <div className="relative z-10 max-w-[90%] sm:max-w-3xl md:max-w-4xl px-4 sm:px-6 md:px-8 py-4 sm:py-6 md:py-8 rounded-xl sm:rounded-2xl md:rounded-3xl bg-black/50">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-white mb-2 sm:mb-4 drop-shadow-lg">
          DURABLE, DEPENDABLE, AND ALWAYS READY!
        </h1>
        <h3 className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl text-gray-200 leading-relaxed">
          SandScape Materials helps you create spaces that last.SandScape
          Materials has been helping contractors, builders, architects, and
          homeowners bring their vision to life.
        </h3>
      </div>
    </section>
  );
}

export default Background;
