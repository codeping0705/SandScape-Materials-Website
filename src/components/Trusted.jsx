import React from "react";

function Trusted() {
  const logos = [
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse3.mm.bing.net%2Fth%2Fid%2FOIP.1WSJj7A60sQpXuAUJ6DSVgHaHa%3Fcb%3D12%26pid%3DApi&f=1&ipt=fc266ae119b0556d9643a01a7a6d78c831018d2124804a5764b46cb7e84335f5&ipo=images",
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Flookaside.fbsbx.com%2Flookaside%2Fcrawler%2Fmedia%2F%3Fmedia_id%3D100047580986761&f=1&nofb=1&ipt=368d343fb6ab24f923901a25f6522a53439ac01333999f29f426a0a2c97a3fa1https://srinathhomes.in/img/shlogo.jpg",
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.FHwcHyV82N2PGr0o0BIItgHaB4%3Fpid%3DApi&f=1&ipt=0e30fbf43891ad38c857dba6fba0dd827695a26440f25d673d7b5c74829d9b53&ipo=images",
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.NZZHsFjn_78vgcw0S6vJ-QHaHa%3Fr%3D0%26pid%3DApi&f=1&ipt=04e19f97a1463797530d928dcd304b6aec3915dc96737fcecdb71c17f189d1e7&ipo=images",
    "https://media.9curry.com/uploads/organization/image/1251/drda-jamshedpur-logo.png",
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.pJpnKmLCyh7_zWgpDohhrwAAAA%3Fpid%3DApi&f=1&ipt=db4ae7a71c45c14fc2e57654e0b4bf9137c4d666bddf8de93906ff543c0c798f&ipo=images",
  ];

  return (
    <section className="w-full py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-12 bg-transparent">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-800 mb-12 drop-shadow-lg">
          Trusted By All Major Brands
        </h1>
        <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-3xl mx-auto mb-10">
          Our construction materials have been trusted and used by top companies
          around the Jamshedpur region. Our dedication to quality work has
          helped us build excellent relations with major construction companies
          and more than{" "}
          <span className="font-semibold text-indigo-600">1000+</span> other
          clients.
        </p>

        {/* Logos Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-6 justify-items-center items-center">
          {logos.map((logo, index) => (
            <div
              key={index}
              className="flex justify-center items-center rounded-xl p-4 transition transform hover:scale-105"
              style={{ width: "180px", height: "180px" }}
            >
              <img
                src={logo}
                alt={`Trusted Company ${index + 1}`}
                className="w-full h-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Trusted;
