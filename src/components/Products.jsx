import React, { useState } from "react";

function Products() {
  const products = [
    {
      name: "Sand",
      img: "https://cdn-icons-png.flaticon.com/128/4490/4490941.png",
      desc: "Perfect soil or sand for building, gardening, and landscaping.",
      bgImg:
        "https://media.istockphoto.com/id/157308943/photo/waves-of-sand.jpg?s=612x612&w=0&k=20&c=IgclKkRCbqShglC7ezR87vqgWJmNdwc--pNTtjeCWCI=",
      relatedProducts: [
        {
          name: "Fine River Sand",
          img: "https://adasand.com/wp-content/uploads/2023/02/sand_ASTM-C33-Sand-13-768x576.jpg",
          desc: "Naturally sourced river sand, ideal for construction.",
        },
        {
          name: "Fresh River Sand",
          img: "https://adasand.com/wp-content/uploads/2023/02/sand_Mortar-Sand.jpg",
          desc: "Naturally sourced river sand, ideal for construction.",
        },
        {
          name: "Course-Sand",
          img: "https://adasand.com/wp-content/uploads/2023/02/sand_Slurry-Sand-768x576.jpg",
          desc: "Manufactured sand, eco-friendly and cost-effective.",
        },
        {
          name: "Filling-Sand",
          img: "https://adasand.com/wp-content/uploads/2023/02/sand_Manufactured-Chat-Sand-768x576.jpg",
          desc: "Manufactured sand, eco-friendly and cost-effective.",
        },
        {
          name: "M-Sand",
          img: "https://adasand.com/wp-content/uploads/2023/02/sand_arena-sand-768x576.jpg",
          desc: "Manufactured sand, eco-friendly and cost-effective.",
        },
        {
          name: "Silica-Sand",
          img: "https://adasand.com/wp-content/uploads/2023/02/sand_arena-sand-768x576.jpg",
          desc: "Manufactured sand, eco-friendly and cost-effective.",
        },
      ],
    },
    {
      name: "Stone Chips",
      img: "https://cdn-icons-png.flaticon.com/128/9920/9920984.png",
      desc: "Screening, chips, and crushed aggregates for outdoors.",
      bgImg:
        "https://media.istockphoto.com/id/1372409031/photo/light-gray-pebbles.jpg?s=612x612&w=0&k=20&c=nXDdmohgqZ_y78sAAaQrBukeA5pWppqLN_xvJ9V5uNQ=",
      relatedProducts: [
        {
          name: "Stone Dust",
          img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fchampionmulch.com%2Fwp-content%2Fuploads%2F2021%2F03%2Fstone-dust-01.jpg&f=1&nofb=1&ipt=dae09b97a4c54433338df995259acbbaa757298e3cd0d4a8045136006f99d715",
          desc: "Durable granite chips for landscaping.",
        },
        {
          name: "10 MM",
          img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2F5.imimg.com%2Fdata5%2FSELLER%2FDefault%2F2023%2F5%2F307691866%2FDD%2FAE%2FNL%2F120458600%2F10mm-construction-aggregate-stone-1000x1000.jpg&f=1&nofb=1&ipt=229f4ac4d796984d5038422b6a03571da1de2680cd659bdd7d753094a898678e",
          desc: "Crushed blue metal for driveways and pathways.",
        },
        {
          name: "20 MM",
          img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2F5.imimg.com%2Fdata5%2FSELLER%2FDefault%2F2021%2F3%2FOI%2FYS%2FIY%2F15724223%2F20mm-stone-metal-aggregates-500x500.jpeg&f=1&nofb=1&ipt=3c2af62fc7538ee17e4ec11f1601b7814a0d2db73a1f4db617da619250cfd1e5",
          desc: "Crushed blue metal for driveways and pathways.",
        },
        {
          name: "40 MM",
          img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%2Fid%2FOIP.MyOqbSsvAhYqYZwdzILfrAHaHa%3Fr%3D0%26pid%3DApi&f=1&ipt=b58382ab5d65f7f2dec24e9e3d8c737411fb619f47191b0bbb0e76723d2a0ad2&ipo=images",
          desc: "Crushed blue metal for driveways and pathways.",
        },
      ],
    },
    {
      name: "Decorative Rock",
      img: "https://cdn-icons-png.flaticon.com/128/14021/14021906.png",
      desc: "Variety of decorative rocks for landscaping.",
      bgImg:
        "https://media.istockphoto.com/id/1083464958/photo/sea-stones-pebbles-nautical-background-texture-nature-background-from-sea-pebbles.jpg?s=612x612&w=0&k=20&c=vxDCPKx-y3GjI2lR13-FVgpFrd3usYc_Iyz0yV0wlKc=",
      relatedProducts: [
        {
          name: "River Pebbles",
          img: "https://media.istockphoto.com/id/627373186/photo/abstract-smooth-round-pebbles-sea-texture-background.jpg?s=612x612&w=0&k=20&c=-wU1H9tqb7HQElvrzo1hjeQK1G6rdgbFU6aHQZKuArU=",
          desc: "Elegant marble chips for gardens.",
        },
        {
          name: "Black Pebbles",
          img: "https://media.istockphoto.com/id/181147641/photo/beach-pebbles.jpg?s=612x612&w=0&k=20&c=roknlEfAgivKGa3UGsiV9uPco5VR4alVI7Y1ap95Ls8=",
          desc: "Durable slate rocks for outdoor décor.",
        },
        {
          name: "Colourfull Pebbles",
          img: "https://media.istockphoto.com/id/522544074/photo/stones-in-water.jpg?s=612x612&w=0&k=20&c=zuq8nmXZFZh3BUHo357qKB8o79ZAWnhrwr0xVC4UAT0=",
          desc: "Durable slate rocks for outdoor décor.",
        },
      ],
    },
    {
      name: "Cement",
      img: "https://cdn-icons-png.flaticon.com/128/7627/7627964.png",
      desc: "High-quality cement ensuring strength and durability.",
      bgImg:
        "https://media.istockphoto.com/id/1140328562/photo/hand-with-a-trowel-in-a-bucket-with-plaster.jpg?s=612x612&w=0&k=20&c=kXFCW3dvCNBNIG6g78PqcmH_YEQE0eiasN-w1pFNJGA=",
      relatedProducts: [
        {
          name: "ACC Cement",
          img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.5rFcK4danryOjAjHKqsHtAHaF4%3Fpid%3DApi&f=1&ipt=e3441a8e8f2628dcce48740a22c0aa6542fd75967d74dec7881e360a6da34b59&ipo=images",
          desc: "Trusted brand for strong and durable construction.",
        },
        {
          name: "UltraTech Cement",
          img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.pJpnKmLCyh7_zWgpDohhrwAAAA%3Fpid%3DApi&f=1&ipt=db4ae7a71c45c14fc2e57654e0b4bf9137c4d666bddf8de93906ff543c0c798f&ipo=images",
          desc: "India’s largest manufacturer of grey cement.",
        },
        {
          name: "Ambuja Cement",
          img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.tBCKTux1_aVC48xR5gY-6gHaEA%3Fpid%3DApi&f=1&ipt=b49f1467b5e5ed6c10d7b935c1321fd9fb214495812af5384bdfbac2eda0239d&ipo=images",
          desc: "Known for eco-friendly and sustainable cement solutions.",
        },
        {
          name: "Dalmia Cement",
          img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.Tj5PSIBWmgXyv9b-QSKkpgHaES%3Fpid%3DApi&f=1&ipt=5df81377d788f566a95223b263d8bc99192c6d2aaf089f743f7015a671f7249a&ipo=images",
          desc: "High strength cement for modern infrastructure.",
        },
        {
          name: "Shree Cement",
          img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.5iqlgEEY2whVf8s0NPxA_AHaHa%3Fpid%3DApi&f=1&ipt=83b9245107fe9ac3195d44d487be5c5f638c58f28a77681ed534025a81becd89&ipo=images",
          desc: "Popular choice for both residential and commercial projects.",
        },
      ],
    },
    {
      name: "Plywoods",
      img: "https://cdn-icons-png.flaticon.com/128/12815/12815146.png",
      desc: "Strong and versatile plywoods for furniture and construction.",
      bgImg:
        "https://media.istockphoto.com/id/106423936/photo/plywood.jpg?s=612x612&w=0&k=20&c=6pbn5BkitSgYqnHBPvHc-4ajQwAPyM2vUuxmY0u8vAw=",
      relatedProducts: [
        {
          name: "Greenply",
          img: "https://media.istockphoto.com/id/1168040721/photo/plywood-texture-and-background.jpg?s=612x612&w=0&k=20&c=r4KR7h7iFeXR61_kM4Z1mZTbR-eZEbREmCNd23-RL4Y=",
          desc: "Leading brand known for durable and premium quality plywood.",
        },
        {
          name: "Century Ply",
          img: "https://media.istockphoto.com/id/492079012/photo/wood-texture-background.jpg?s=612x612&w=0&k=20&c=kBKC_D4OUq9dtuNPEJiu62EZ79vG1rTVv2lJyxjkONs=",
          desc: "Trusted for innovative designs and long-lasting performance.",
        },
        {
          name: "Kitply",
          img: "https://media.istockphoto.com/id/157190978/photo/close-up-view-of-a-uniformly-lit-birch-plywood-board.jpg?s=612x612&w=0&k=20&c=3KAV9NiXJr-MKN9smqSGOUAQmLXyE2JyMNBeNZ9x4ag=",
          desc: "Affordable and strong plywood for all construction needs.",
        },
        {
          name: "Sarda Plywood (DURO)",
          img: "https://media.istockphoto.com/id/1508481735/photo/wood-wooden-background-material.jpg?s=612x612&w=0&k=20&c=mEeMIknE_Iy5ID80yS-uoHBowHsUa3VfJriLx5HYfs4=",
          desc: "Renowned for decorative and premium-grade plywood.",
        },
        {
          name: "National Plywood",
          img: "https://media.istockphoto.com/id/1400136454/photo/wood-plank-panel-texture-outdated-mahogany-table-background.jpg?s=612x612&w=0&k=20&c=qOa3uohMglKoK2pNxMmr7Y9UTyOmp92137gloikW5oM=",
          desc: "Known for quality products at competitive prices.",
        },
      ],
    },
    {
      name: "TMT Bars",
      img: "https://cdn-icons-png.flaticon.com/128/5672/5672081.png",
      desc: "Premium-grade TMT bars for strength and flexibility.",
      bgImg:
        "https://media.istockphoto.com/id/1143945037/photo/stack-of-steel-bar-texture-in-construction-site-for-background.jpg?s=612x612&w=0&k=20&c=PaQBJ6ymv7ehdghW1SLU_EhjDPKPrivFuh_lDwQJthE=",
      relatedProducts: [
        {
          name: "TATA Tiscon",
          img: "https://media.istockphoto.com/id/1063784898/photo/building-armature-steel-bars-stack-on-white-background.jpg?s=612x612&w=0&k=20&c=fW1lo902dN0Oe_H3iSHKhuM9kS5pUOFJrO6Fp-EjH8Y=",
          desc: "Trusted TMT bars with superior strength and durability.",
        },
        {
          name: "JSW Steel",
          img: "https://media.istockphoto.com/id/1063784898/photo/building-armature-steel-bars-stack-on-white-background.jpg?s=612x612&w=0&k=20&c=fW1lo902dN0Oe_H3iSHKhuM9kS5pUOFJrO6Fp-EjH8Y=",
          desc: "High-quality TMT bars ensuring long-lasting construction.",
        },
        {
          name: "Sail TMT",
          img: "https://media.istockphoto.com/id/1063784898/photo/building-armature-steel-bars-stack-on-white-background.jpg?s=612x612&w=0&k=20&c=fW1lo902dN0Oe_H3iSHKhuM9kS5pUOFJrO6Fp-EjH8Y=",
          desc: "Strong and reliable bars from Steel Authority of India.",
        },
        {
          name: "Kamdhenu TMT",
          img: "https://media.istockphoto.com/id/1063784898/photo/building-armature-steel-bars-stack-on-white-background.jpg?s=612x612&w=0&k=20&c=fW1lo902dN0Oe_H3iSHKhuM9kS5pUOFJrO6Fp-EjH8Y=",
          desc: "Popular TMT bars with excellent bendability and strength.",
        },
        {
          name: "Vizag Steel TMT",
          img: "https://media.istockphoto.com/id/1063784898/photo/building-armature-steel-bars-stack-on-white-background.jpg?s=612x612&w=0&k=20&c=fW1lo902dN0Oe_H3iSHKhuM9kS5pUOFJrO6Fp-EjH8Y=",
          desc: "High tensile strength and corrosion-resistant bars.",
        },
      ],
    },
    {
      name: "Bricks",
      img: "https://cdn-icons-png.flaticon.com/128/138/138498.png",
      desc: "Durable, eco-friendly, and high-quality bricks.",
      bgImg:
        "https://media.istockphoto.com/id/622800884/photo/close-up-of-industrial-bricklayer-installing-bricks-on-construction-site.jpg?s=612x612&w=0&k=20&c=5h8_HF5wWNsBw7Pw9YoneA4KhtcPslH5iT1fiW_lJZs=",
      relatedProducts: [
        {
          name: "Clay Bricks",
          img: "https://media.istockphoto.com/id/176848513/photo/single-old-red-brick-isolated-on-white-background.jpg?s=612x612&w=0&k=20&c=ckPcVIViH7Eh71IyL_a1Vqqf4x48b8QATvlwv9IPBME=",
          desc: "Traditional red clay bricks, strong and durable for all types of construction.",
        },
        {
          name: "Fly Ash Bricks",
          img: "https://media.istockphoto.com/id/182802190/photo/grey-brick.jpg?s=612x612&w=0&k=20&c=HuMLGlSN5Uc-q3nXqf5_6C6BD5WxwsS2E8oEwxae4vE=",
          desc: "Eco-friendly bricks made with fly ash, lightweight yet durable.",
        },
        {
          name: "AAC Bricks",
          img: "https://media.istockphoto.com/id/900363462/photo/cinder-block.jpg?s=612x612&w=0&k=20&c=OWujf0g64NRGRcIIwmn4SjBNNOIiMW5PL4YemA9Z3fg=",
          desc: "Manufactured from concrete, offering strength and uniformity.",
        },
        {
          name: "Hollow Bricks",
          img: "https://media.istockphoto.com/id/1447942826/photo/red-brick-stack-isolated-on-a-white-background-3d-illustration.jpg?s=612x612&w=0&k=20&c=7TktWFMW74kM5Eq2gJ5yFUrnZf7zqY1oygjqTu8K6ck=",
          desc: "Lightweight hollow bricks provide thermal insulation and cost savings.",
        },
        {
          name: "Red Bricks",
          img: "https://media.istockphoto.com/id/174625708/photo/brick.jpg?s=612x612&w=0&k=20&c=_z155P12_xCiYGv4W5gg7QWdTtPndPPanBusep06yk4=",
          desc: "High-density, water-resistant bricks for load-bearing structures.",
        },
        {
          name: "Paper block Bricks",
          img: "https://media.istockphoto.com/id/121681893/photo/brick.jpg?s=612x612&w=0&k=20&c=SrKharOV0ds4bzL7MAuGm0g71P2iX6XVXMpwGvYNU0Q=",
          desc: "High-density, water-resistant bricks for load-bearing structures.",
        },
      ],
    },
    {
      name: "Quartz Stone",
      img: "https://cdn-icons-png.flaticon.com/128/4330/4330671.png",
      desc: "Stylish quartz stones for decorative projects.",
      bgImg:
        "https://media.istockphoto.com/id/1342606779/photo/white-marble-gravel-texture-top-view-close-up.jpg?s=612x612&w=0&k=20&c=qWueqxUasGHYYdeFKBgjWdrpZnjl0emUUWhAeu0gRXA=",
      relatedProducts: [
        {
          name: "White Quartz",
          img: "https://media.istockphoto.com/id/1293767727/photo/detail-from-a-quartz-rock.jpg?s=612x612&w=0&k=20&c=KegvD_F563Ly1PjScb8B5utRiA1-arK14OSZJzGE28k=",
          desc: "Elegant white quartz for flooring and design.",
        },
        {
          name: "Coloured Quartz",
          img: "https://media.istockphoto.com/id/922772494/photo/minerals-collection-set-iron-ore-bauxite-sandstone-apatite-quartz-phosphorite-magnesite-gypsum.jpg?s=612x612&w=is&k=20&c=o2IcI-0pzdhl3D2BIQTHA1jHvdXGxAg1hpdUVd_lwOw=",
          desc: "Premium black quartz for modern interiors.",
        },
      ],
    },
  ];

  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <section
      className="relative w-full py-16 px-4 sm:px-6 lg:px-12 
      bg-[url('https://i.pinimg.com/1200x/44/5e/d0/445ed038338453b2c8aeadb14ed171e4.jpg')] 
      bg-cover bg-center bg-fixed"
    >
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-white/80"></div>

      <div className="relative max-w-7xl mx-auto text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-10 drop-shadow-lg">
          Our Products
        </h1>

        {/* Product Grid */}
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product, index) => (
            <div
              key={index}
              onClick={() => setSelectedProduct(product)}
              className="cursor-pointer bg-transparent/10 backdrop-blur-md rounded-3xl shadow-lg hover:shadow-2xl transition-transform duration-300 p-6 sm:p-8 flex flex-col items-center text-center hover:-translate-y-2 border border-white/30"
            >
              <div className="bg-white/50 p-4 sm:p-6 rounded-2xl mb-4 sm:mb-5 flex items-center justify-center transition-transform duration-300 hover:scale-110 shadow-inner">
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-16 h-16 sm:w-20 sm:h-20 object-contain"
                />
              </div>
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-2">
                {product.name}
              </h2>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                {product.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedProduct && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4 animate-fadeIn">
            <div className="bg-white/40 backdrop-blur-md rounded-3xl shadow-2xl max-w-5xl w-full p-6 sm:p-8 relative overflow-y-auto max-h-[90vh] animate-slideUp">
              {/* Close button */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 text-gray-900 hover:text-black text-2xl sm:text-3xl font-bold transition-transform hover:scale-110"
              >
                &times;
              </button>

              {/* Product Header */}
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 sm:mb-6 text-gray-900 text-center">
                Related Products
              </h2>

              <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 md:grid-cols-3">
                {selectedProduct.relatedProducts.map((item, i) => (
                  <div
                    key={i}
                    className="relative rounded-2xl overflow-hidden p-4 sm:p-5 flex flex-col items-center text-center hover:scale-105 transition-transform duration-300 bg-white/30 backdrop-blur-md shadow-lg"
                  >
                    <div className="bg-white/20 p-3 sm:p-4 mb-3 sm:mb-4 flex items-center justify-center shadow-inner hover:scale-110 transition-transform duration-300">
                      <img
                        src={item.img}
                        alt={item.name}
                        className="w-20 h-20 sm:w-24 sm:h-24 object-contain"
                      />
                    </div>
                    <h4 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 mb-1 sm:mb-2">
                      {item.name}
                    </h4>
                    <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
                <button
                  onClick={() => window.open("public/priceChart.pdf", "_blank")}
                  className="px-6 sm:px-8 py-2 sm:py-3 bg-indigo-600 text-white font-semibold rounded-full shadow-md hover:bg-indigo-700 hover:scale-105 hover:shadow-lg transition-all duration-300 text-sm sm:text-base"
                >
                  View Price Chart
                </button>

                <button className="px-6 sm:px-8 py-2 sm:py-3 bg-green-600 text-white font-semibold rounded-full shadow-md hover:bg-green-700 hover:scale-105 hover:shadow-lg transition-all duration-300 text-sm sm:text-base">
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Tailwind Animations */}
      <style jsx="true">{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }

        @keyframes slideUp {
          from {
            transform: translateY(50px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        .animate-slideUp {
          animation: slideUp 0.3s ease-out forwards;
        }
      `}</style>
    </section>
  );
}

export default Products;
