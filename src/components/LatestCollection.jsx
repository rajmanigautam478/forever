import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

const LatestCollection = () => {
  const { allProducts } = useContext(ShopContext);
  const { addToCart } = useContext(ShopContext); // Get addToCart from ShopContext

  return (
    <>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 md:py-20">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800">Latest Collection</h2>
          <p className="text-gray-600 mt-4 text-lg">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>
        </div>

      
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          {allProducts.slice(0, 10).map((item) => (
            <Link to={`/product/${item._id}`} key={item._id} className="p-4 border rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer block">
              <div className="overflow-hidden rounded-md mb-2">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="mt-2 text-base font-medium text-gray-800">{item.name}</p>
              <p className="font-semibold text-lg text-gray-900 mt-1">${item.price}</p>
              <button
                onClick={(e) => {
                  e.preventDefault(); // Prevent navigating to product detail page
                  e.stopPropagation(); // Stop event propagation
                  addToCart(item._id, 1);
                }}
                className="mt-4 w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
              >
                Add to Cart
              </button>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
};

export default LatestCollection;
