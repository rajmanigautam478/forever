import React, { useState, useContext } from 'react';
import Input from '../components/Input'; // Assuming Input component is now available
import { ShopContext } from '../context/ShopContext';
import { useNavigate } from 'react-router-dom';
import { assets } from '../assets/assets.js'; // Import assets for logos

const PlaceOrder = () => {
  const [shippingAddress, setShippingAddress] = useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('creditCard'); // Placeholder
  const { cartItems, allProducts, emptyCart } = useContext(ShopContext);
  const navigate = useNavigate();

  // Helper to get product details from its ID
  const getProductById = (id) => {
    return allProducts.find(product => (product._id || product.id) === id);
  };

  let subtotal = 0;
  const productsInCart = Object.keys(cartItems).filter(itemId => cartItems[itemId] > 0);

  productsInCart.forEach(itemId => {
    const product = getProductById(itemId);
    if (product) {
      subtotal += product.price * cartItems[itemId];
    }
  });

  // Redirect if cart is empty
  if (productsInCart.length === 0) {
    // This check is important to prevent placing an empty order
    navigate('/'); // Or to /cart
  }

  const handleShippingChange = (e) => {
    setShippingAddress({ ...shippingAddress, [e.target.name]: e.target.value });
  };

  const shipping = subtotal > 0 ? 5.00 : 0; // Example shipping logic
  const total = subtotal + shipping;

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Placing Order:', { shippingAddress, paymentMethod, cartItems, total });
    alert('Order placed successfully! Thank you for your purchase.');
    emptyCart(); // Clear the cart
    navigate('/order'); // Redirect to orders page or confirmation page
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 md:py-20">
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-8 text-center">Place Order</h1>

      <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row gap-10">
        {/* Shipping Information */}
        <div className="w-full lg:w-2/3 bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Shipping Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="First Name"
              id="firstName"
              name="firstName"
              type="text"
              value={shippingAddress.firstName}
              onChange={handleShippingChange}
              required
            />
            <Input
              label="Last Name"
              id="lastName"
              name="lastName"
              type="text"
              value={shippingAddress.lastName}
              onChange={handleShippingChange}
              required
            />
            <Input
              label="Email"
              id="email"
              name="email"
              type="email"
              value={shippingAddress.email}
              onChange={handleShippingChange}
              required
            />
            <Input
              label="Street Address"
              id="street"
              name="street"
              type="text"
              value={shippingAddress.street}
              onChange={handleShippingChange}
              required
            />
            <Input
              label="City"
              id="city"
              name="city"
              type="text"
              value={shippingAddress.city}
              onChange={handleShippingChange}
              required
            />
            <Input
              label="State/Province"
              id="state"
              name="state"
              type="text"
              value={shippingAddress.state}
              onChange={handleShippingChange}
              required
            />
            <Input
              label="Zip Code"
              id="zipCode"
              name="zipCode"
              type="text"
              value={shippingAddress.zipCode}
              onChange={handleShippingChange}
              required
            />
            <Input
              label="Country"
              id="country"
              name="country"
              type="text"
              value={shippingAddress.country}
              onChange={handleShippingChange}
              required
            />
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mt-10 mb-6">Payment Method</h2>
          <div className="flex items-center gap-4">
            <label className="flex items-center text-gray-700 cursor-pointer">
              <input
                type="radio"
                name="paymentMethod"
                value="creditCard"
                checked={paymentMethod === 'creditCard'}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="form-radio h-4 w-4 text-blue-600 transition duration-150 ease-in-out"
              />
              <span className="ml-2">Credit Card</span>
              <img src={assets.stripe_logo} alt="Stripe" className="h-6 ml-2" />
            </label>
            <label className="flex items-center text-gray-700 cursor-pointer">
              <input
                type="radio"
                name="paymentMethod"
                value="paypal"
                checked={paymentMethod === 'paypal'}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="form-radio h-4 w-4 text-blue-600 transition duration-150 ease-in-out"
              />
              <span className="ml-2">PayPal</span>
              <img src={assets.razorpay_logo} alt="Razorpay" className="h-6 ml-2" />
            </label>
          </div>
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-1/3 bg-white p-6 rounded-lg shadow-md h-fit">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Order Summary</h2>
          <div className="border-b border-gray-200 pb-4 mb-4">
            {productsInCart.map(itemId => {
                const product = getProductById(itemId);
                const quantityInCart = cartItems[itemId];
                if (!product) return null;
                return (
                    <div key={itemId} className="flex justify-between text-gray-700 mb-2">
                        <span>{product.name} (x{quantityInCart})</span>
                        <span>${(product.price * quantityInCart).toFixed(2)}</span>
                    </div>
                );
            })}
          </div>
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
          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-green-700 transition mt-6"
          >
            Place Order
          </button>
        </div>
      </form>
    </section>
  );
};

export default PlaceOrder