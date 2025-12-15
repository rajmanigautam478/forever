import React, { useContext } from "react";
import { BestSellerContext } from "../context/BestSellerContext";

const BestSell = () => {
  const { bestSellerProducts } = useContext(BestSellerContext);

  return (
    <section className="max-w-7xl mx-auto px-4">

      {/* Heading */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold">Best Seller</h1>
        <p className="text-gray-600 mt-2">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry.
        </p>
      </div>

      {/* Products */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {bestSellerProducts.slice(0, 10).map((item) => (
          <div key={item._id} className="cursor-pointer">
            <img
              src={item.image[0]}
              alt={item.name}
              className="w-full hover:scale-105 transition"
            />
            <p className="mt-2 text-sm">{item.name}</p>
            <p className="font-semibold">₹{item.price}</p>
          </div>
        ))}
      </div>

    </section>
  );
};

export default BestSell;
