import React from "react";

function PriceChart() {
  // You can dynamically populate this table from your products array
  const prices = [
    { name: "Sand", price: "₹500/ton" },
    { name: "Stone Chips", price: "₹1200/ton" },
    { name: "Cement", price: "₹350/bag" },
  ];

  return (
    <section className="w-full py-12 px-6 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-8 text-center">
          Product Price Chart
        </h1>
        <table className="w-full bg-white rounded-lg shadow-md overflow-hidden">
          <thead className="bg-gray-200 text-gray-800">
            <tr>
              <th className="p-4 text-left">Product</th>
              <th className="p-4 text-left">Price</th>
            </tr>
          </thead>
          <tbody>
            {prices.map((item, i) => (
              <tr
                key={i}
                className={i % 2 === 0 ? "bg-gray-100" : "bg-gray-50"}
              >
                <td className="p-4">{item.name}</td>
                <td className="p-4">{item.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default PriceChart;
