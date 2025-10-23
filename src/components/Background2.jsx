import React from "react";
import Bg2 from "../assets/bg2.mp4";

function Background2() {
  return (
    <section className="relative w-full h-[60vh] sm:h-[65vh] md:h-[70vh] flex items-center justify-center text-center overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src={Bg2} />
      </video>

      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/70"></div>

      <div className="relative z-10 max-w-3xl px-4 sm:px-6 md:px-8 py-6 md:py-12">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white drop-shadow-2xl">
          TRUSTED SERVICE. QUALITY PRODUCTS. EVERY PROJECT, EVERY TIME.
        </h1>
      </div>
    </section>
  );
}

export default Background2;
