import React, { useState } from "react";
// import Devanshu from "../assets/devanshu.jpg";
// import Aditya from "../assets/Aditya.jpg";
// import Sai from "../assets/sai.jpg";
// import Ritik from "../assets/Ritik.mp4";

const teamMembers = [
  {
    name: "Devanshu Agarwal",
    role: "Founder & CEO",
    img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.Zvs5IHgOO5kip7A32UwZJgHaHa%3Fcb%3D12%26pid%3DApi&f=1&ipt=81fe30a510f483bc83172a8e542df01b522e283edd008f8da2b6bd8933d35a91&ipo=images",
    desc: "Founder of SandScape Materials. Passionate about delivering high-quality construction materials and building strong client relationships.",
    socials: {
      linkedin: "https://www.linkedin.com",
      github: "https://www.github.com",
      twitter: "https://twitter.com/",
    },
  },
  {
    name: "Ritik K",
    role: "Operations Manager",
    img:
      "https://img.freepik.com/free-vector/young-man-orange-hoodie_1308-175788.jpg",
    desc: "Oversees day-to-day operations ensuring timely deliveries and smooth workflow.",
    socials: { linkedin: "#", github: "#", twitter: "#" },
  },
  {
    name: "Aditya Agarwal",
    role: "Marketing Head",
    img: "https://img.freepik.com/free-vector/young-man-black-shirt_1308-173618.jpg",
    desc: "Leads the marketing team to grow brand awareness and client engagement.",
    socials: { linkedin: "#", github: "#", twitter: "#" },
  },
  {
    name: "Aman Gupta",
    role: "Sales Executive",
    img: "https://img.freepik.com/free-vector/smiling-young-man-vector-illustration_1308-176659.jpg",
    desc: "Handles client queries, quotations, and ensures customer satisfaction.",
    socials: { linkedin: "#", github: "#", twitter: "#" },
  },
];

function Team() {
  const [flippedIndex, setFlippedIndex] = useState(null);
  const [modalMedia, setModalMedia] = useState(null); // { type: 'img' | 'video', src: '' }

  const toggleFlip = (index) => {
    setFlippedIndex(flippedIndex === index ? null : index);
  };

  const openModal = (member) => {
    if (member.img) setModalMedia({ type: "img", src: member.img });
    else if (member.video) setModalMedia({ type: "video", src: member.video });
  };

  const closeModal = () => setModalMedia(null);

  return (
    <section className="w-full py-16 sm:py-20 lg:py-28 px-6 sm:px-10 lg:px-16 bg-gray-50">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-800 mb-6 drop-shadow-md">
          Meet Our Team
        </h1>
        <p className="text-gray-600 text-base sm:text-lg md:text-xl max-w-3xl mx-auto mb-12">
          Our dedicated team of professionals works hard to ensure the best
          quality and service for our clients.
        </p>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="relative w-full h-96 perspective"
              onClick={() => toggleFlip(index)}
            >
              <div
                className={`relative w-full h-full duration-700 transform-style preserve-3d ${
                  flippedIndex === index ? "rotate-y-180" : ""
                } hover:rotate-y-180 md:hover:rotate-y-180`}
              >
                {/* Front Side */}
                <div className="absolute w-full h-full backface-hidden bg-white rounded-3xl shadow-lg p-6 sm:p-8 flex flex-col justify-center items-center cursor-pointer">
                  {member.img && (
                    <img
                      src={member.img}
                      alt={member.name}
                      className="w-32 h-32 sm:w-36 sm:h-36 rounded-full object-cover border-4 border-indigo-500 mb-4"
                      onClick={(e) => {
                        e.stopPropagation();
                        openModal(member);
                      }}
                    />
                  )}
                  {member.video && (
                    <video
                      src={member.video}
                      className="w-32 h-32 sm:w-36 sm:h-36 rounded-full object-cover border-4 border-indigo-500 mb-4"
                      autoPlay
                      loop
                      muted
                      onClick={(e) => {
                        e.stopPropagation();
                        openModal(member);
                      }}
                    />
                  )}
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-1">
                    {member.name}
                  </h3>
                  <p className="text-indigo-600 font-semibold">{member.role}</p>
                </div>

                {/* Back Side */}
                <div className="absolute w-full h-full backface-hidden rotate-y-180 bg-indigo-50 rounded-3xl shadow-lg p-6 sm:p-8 flex flex-col justify-center items-center text-center">
                  <p className="text-gray-700 text-sm sm:text-base mb-4">
                    {member.desc}
                  </p>
                  <div className="flex justify-center gap-4">
                    {member.socials.linkedin && (
                      <a
                        href={member.socials.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-indigo-600 hover:text-indigo-800 transition"
                      >
                        <i className="fab fa-linkedin fa-lg"></i>
                      </a>
                    )}
                    {member.socials.github && (
                      <a
                        href={member.socials.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-800 hover:text-gray-900 transition"
                      >
                        <i className="fab fa-github fa-lg"></i>
                      </a>
                    )}
                    {member.socials.twitter && (
                      <a
                        href={member.socials.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:text-blue-600 transition"
                      >
                        <i className="fab fa-twitter fa-lg"></i>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal for image/video */}
      {modalMedia && (
        <div
          className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 p-4"
          onClick={closeModal}
        >
          <div
            className="relative max-w-xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-2 right-2 text-white text-2xl font-bold z-50"
              onClick={closeModal}
            >
              &times;
            </button>
            {modalMedia.type === "img" ? (
              <img
                src={modalMedia.src}
                alt="Team member"
                className="w-full h-auto rounded-xl shadow-xl"
              />
            ) : (
              <video
                src={modalMedia.src}
                controls
                autoPlay
                className="w-full h-auto rounded-xl shadow-xl"
              />
            )}
          </div>
        </div>
      )}

      {/* Tailwind CSS custom classes for 3D flip */}
      <style>
        {`
          .perspective {
            perspective: 1000px;
          }
          .backface-hidden {
            backface-visibility: hidden;
          }
          .rotate-y-180 {
            transform: rotateY(180deg);
          }
          .transform-style {
            transform-style: preserve-3d;
          }
        `}
      </style>
    </section>
  );
}

export default Team;
