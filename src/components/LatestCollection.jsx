import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";

const LatestCollection = () => {
  const { products } = useContext(ShopContext);

  return (
    <>
      <section className="max-w-7xl mx-auto px-4">
        {/* Heading */}
        <div className="mb-8">
          <div className="flex items-center space-x-2">
            <span className="w-8 h-[2px] bg-black mx-auto"></span>
            <span className="font-semibold text-3xl mx-auto">
              Latest Collection
            </span>
          </div>
          <p className="text-gray-600 mt-2 mx-10">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>
        </div>

      
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {products.slice(0, 10).map((item) => (
            <div key={item.id} className="cursor-pointer">
              <img
                src={item.image}
                alt={item.name}
                className="w-full hover:scale-105 transition"
              />
              <p className="mt-2 text-sm">{item.name}</p>
              <p className="font-semibold">${item.price}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default LatestCollection;
