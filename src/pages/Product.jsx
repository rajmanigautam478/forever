import React, { useState } from 'react';
import { CiStar } from 'react-icons/ci'; // Assuming you have react-icons installed

const Product = () => {
  // Placeholder product data
  const product = {
    _id: '1',
    name: 'Elegant Summer Dress',
    image: [
      'https://via.placeholder.com/600x600/f87171/ffffff?text=Product+Image+1',
      'https://via.placeholder.com/600x600/fbbf24/ffffff?text=Product+Image+2',
      'https://via.placeholder.com/600x600/34d399/ffffff?text=Product+Image+3',
      'https://via.placeholder.com/600x600/60a5fa/ffffff?text=Product+Image+4',
    ],
    category: 'Women',
    price: 99.99,
    description: 'A beautiful and elegant summer dress, perfect for any occasion. Made with high-quality, breathable fabric for maximum comfort and style.',
    rating: 4.5,
    numReviews: 120,
  };

  const [mainImage, setMainImage] = useState(product.image[0]);
  const [quantity, setQuantity] = useState(1);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 md:py-20">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Image Gallery */}
        <div className="w-full md:w-1/2 flex flex-col items-center">
          <img
            src={mainImage}
            alt={product.name}
            className="w-full max-w-lg h-auto object-cover rounded-lg shadow-md mb-4"
          />
          <div className="flex gap-4 overflow-x-auto w-full max-w-lg justify-center">
            {product.image.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`${product.name} thumbnail ${index + 1}`}
                className={`w-20 h-20 object-cover rounded-md cursor-pointer border-2 ${
                  mainImage === img ? 'border-blue-500' : 'border-transparent'
                } hover:border-blue-300 transition`}
                onClick={() => setMainImage(img)}
              />
            ))}
          </div>
        </div>

        {/* Product Details */}
        <div className="w-full md:w-1/2 p-4">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">
            {product.name}
          </h1>
          <p className="text-xl font-semibold text-gray-900 mb-4">
            ${product.price.toFixed(2)}
          </p>

          <div className="flex items-center mb-4">
            <div className="flex text-yellow-500">
              {[...Array(Math.floor(product.rating))].map((_, i) => (
                <CiStar key={i} className="h-5 w-5 fill-current" />
              ))}
              {product.rating % 1 !== 0 && (
                <CiStar className="h-5 w-5 fill-current opacity-50" /> // Half star approximation
              )}
            </div>
            <span className="ml-2 text-gray-600">
              ({product.numReviews} Reviews)
            </span>
          </div>

          <p className="text-gray-700 leading-relaxed mb-6">
            {product.description}
          </p>

          <div className="flex items-center mb-6">
            <span className="font-semibold text-gray-800 mr-4">Quantity:</span>
            <div className="flex border rounded-md overflow-hidden">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-3 py-1 bg-gray-100 hover:bg-gray-200"
              >
                -
              </button>
              <input
                type="text"
                value={quantity}
                readOnly
                className="w-12 text-center border-l border-r border-gray-200"
              />
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-3 py-1 bg-gray-100 hover:bg-gray-200"
              >
                +
              </button>
            </div>
          </div>

          <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-blue-700 transition">
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
};

export default Product