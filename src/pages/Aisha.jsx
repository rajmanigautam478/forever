import React, { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { CiStar } from 'react-icons/ci';
import { ShopContext } from '../context/ShopContext';

const Aisha = () => {
  const { id } = useParams();
  const { allProducts } = useContext(ShopContext); // Get allProducts from ShopContext
  const { addToCart } = useContext(ShopContext); // Get addToCart from ShopContext

  const [product, setProduct] = useState(null);
  const [mainImage, setMainImage] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    // Find the product from the single source of truth (allProducts from ShopContext)
    const foundProduct = allProducts.find(p => (p._id || p.id) === id);

    if (foundProduct) {
      setProduct(foundProduct);
      setMainImage(foundProduct.image[0] || foundProduct.image); // Handle cases where image might be a string or array
    } else {
      setProduct(null); // Product not found
    }
    setLoading(false);
  }, [id, allProducts]); // Depend on allProducts

  if (loading) {
    return <div className="text-center py-20 text-gray-600">Loading product details...</div>;
  }

  if (!product) {
    return <div className="text-center py-20 text-red-600 text-xl">Product Not Found</div>;
  }

  const images = Array.isArray(product.image) ? product.image : [product.image];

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
            {images.map((img, index) => (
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
              {[...Array(Math.floor(product.rating || 0))].map((_, i) => ( // Default rating to 0 if not present
                <CiStar key={i} className="h-5 w-5 fill-current" />
              ))}
              {product.rating % 1 !== 0 && (
                <CiStar className="h-5 w-5 fill-current opacity-50" /> // Half star approximation
              )}
            </div>
            <span className="ml-2 text-gray-600">
              ({product.numReviews || 0} Reviews)
            </span>
          </div>

          <p className="text-gray-700 leading-relaxed mb-6">
            {product.description}
          </p>

          <div className="flex items-center mb-6">
            <span className="font-semibold text-gray-800 mr-4">Quantity:</span>
            <div className="flex border rounded-md overflow-hidden">
              <button
                onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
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
                onClick={() => setQuantity(prev => prev + 1)}
                className="px-3 py-1 bg-gray-100 hover:bg-gray-200"
              >
                +
              </button>
            </div>
          </div>

          <button
            onClick={() => addToCart(product._id || product.id, quantity)}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-blue-700 transition"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
};

export default Aisha