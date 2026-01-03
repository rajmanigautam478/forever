import React, { useContext } from 'react';
import { assets } from '../assets/assets.js'; // Assuming assets includes a cross_icon
import { ShopContext } from '../context/ShopContext';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cartItems, allProducts, removeFromCart, addToCart } = useContext(ShopContext);
  const navigate = useNavigate();

  // Helper to get product details from its ID
  const getProductById = (id) => {
    return allProducts.find(product => (product._id || product.id) === id);
  };

  let subtotal = 0;
  // Filter cartItems to only include products that actually exist in allProducts and have quantity > 0
  const productsInCart = Object.keys(cartItems).filter(itemId => cartItems[itemId] > 0);

  productsInCart.forEach(itemId => {
    const product = getProductById(itemId);
    if (product) {
      subtotal += product.price * cartItems[itemId];
    }
  });

  const shipping = subtotal > 0 ? 5.00 : 0; // Example shipping logic
  const total = subtotal + shipping;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 md:py-20">
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-8 text-center">Your Shopping Cart</h1>

      {productsInCart.length === 0 ? (
        <p className="text-center text-gray-600 text-lg">Your cart is empty.</p>
      ) : (
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Cart Items */}
          <div className="w-full lg:w-2/3">
            <div className="hidden md:grid grid-cols-6 gap-4 font-bold text-gray-700 pb-3 border-b border-gray-200">
              <span className="col-span-2">Product</span>
              <span>Price</span>
              <span>Quantity</span>
              <span>Total</span>
              <span>Remove</span>
            </div>
            {productsInCart.map(itemId => {
              const product = getProductById(itemId);
              const quantityInCart = cartItems[itemId];
              if (!product) return null; // Skip if product not found

              return (
                <div key={itemId} className="grid grid-cols-2 md:grid-cols-6 items-center gap-4 py-4 border-b border-gray-100">
                  <div className="flex items-center col-span-2">
                    <img src={Array.isArray(product.image) ? product.image[0] : product.image} alt={product.name} className="w-20 h-20 object-cover rounded-md mr-4" />
                    <p className="font-medium text-gray-800">{product.name}</p>
                  </div>
                  <p className="text-gray-600">${product.price.toFixed(2)}</p>
                  <div className="flex items-center border rounded-md overflow-hidden w-24">
                    <button
                      onClick={() => removeFromCart(itemId, 1)}
                      className="px-2 py-1 bg-gray-100 hover:bg-gray-200"
                    >
                      -
                    </button>
                    <input
                      type="text"
                      value={quantityInCart}
                      readOnly
                      className="w-8 text-center border-l border-r border-gray-200"
                    />
                    <button
                      onClick={() => addToCart(itemId, 1)}
                      className="px-2 py-1 bg-gray-100 hover:bg-gray-200"
                    >
                      +
                    </button>
                  </div>
                  <p className="font-semibold text-lg text-gray-900">${(product.price * quantityInCart).toFixed(2)}</p>
                  <button onClick={() => removeFromCart(itemId, quantityInCart)} className="text-red-500 hover:text-red-700">
                    <img src={assets.cross_icon} alt="Remove" className="w-5 h-5" />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Cart Summary */}
          <div className="w-full lg:w-1/3 bg-white p-6 rounded-lg shadow-md h-fit">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Cart Summary</h2>
            <div className="flex justify-between mb-2">
              <p className="text-gray-700">Subtotal</p>
              <p className="text-gray-800">${subtotal.toFixed(2)}</p>
            </div>
            <div className="flex justify-between mb-2">
              <p className="text-gray-700">Shipping</p>
              <p className="text-gray-800">${shipping.toFixed(2)}</p>
            </div>
            <div className="flex justify-between font-bold text-xl border-t border-gray-200 pt-4 mt-4">
              <p className="text-gray-800">Total</p>
              <p className="text-gray-900">${total.toFixed(2)}</p>
            </div>
            <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-blue-700 transition mt-6"
              onClick={() => navigate('/placeorder')}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Cart