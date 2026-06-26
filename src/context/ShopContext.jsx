import { createContext } from "react";
import { products as initialProducts } from "../assets/assets.js"; // Import initialProducts from assets.js
import React, { useState, useEffect, useMemo } from "react"; // Added useEffect, useMemo

export const ShopContext = createContext();

// Initial admin user for testing
const adminUser = {
  email: 'admin@example.com',
  password: 'adminpassword', // In a real app, hash this!
  role: 'admin',
};

// Initialize users with an optional admin user
const initialUsers = [adminUser];

const ShopContextProvider = (props) => {
  const [cartItems, setCartItems] = useState({}); // { productId: quantity }
  const [searchQuery, setSearchQuery] = useState(""); // Global search query state
  const [allProducts, setAllProducts] = useState(initialProducts); // Manage products internally, initialized with initialProducts
  const [users, setUsers] = useState(initialUsers); // Manage registered users internally, initialized with admin
  const [currentUser, setCurrentUser] = useState(null); // Currently logged-in user

  // Memoize sorted products to avoid re-sorting on every render
  const sortedProducts = useMemo(() => {
    // Create a shallow copy before sorting to avoid modifying state directly
    return [...allProducts].sort((a, b) => (b.date || 0) - (a.date || 0));
  }, [allProducts]);

  // Initialize cart with 0 quantity for all products
  // Assuming product IDs are unique and accessible
  // This is a simplified initialization. In a real app, you might fetch initial cart from backend.
  const initializeCart = () => {
    let cart = {};
    // Assuming all products have an 'id' or '_id'
    sortedProducts.forEach(product => { // Use sortedProducts for cart initialization
      cart[product.id || product._id] = 0;
    });
    setCartItems(cart);
  };


  // Call initializeCart once on component mount
  useEffect(() => {
    initializeCart();
  }, [sortedProducts]); // Re-initialize cart if sortedProducts change


  const addToCart = (itemId, quantityToAdd = 1) => {
    setCartItems((prev) => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + quantityToAdd,
    }));
  };

  const removeFromCart = (itemId, quantityToRemove = 1) => {
    setCartItems((prev) => ({
      ...prev,
      [itemId]: Math.max(0, (prev[itemId] || 0) - quantityToRemove),
    }));
  };

  const getTotalCartItems = () => {
    let totalItem = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        totalItem += cartItems[item];
      }
    }
    return totalItem;
  };

  const addProduct = (newProduct) => {
    // Generate a unique ID (simple counter for now)
    const newId = `prod-${allProducts.length + 1}-${Date.now()}`;
    setAllProducts((prevProducts) => [
      ...prevProducts,
      { ...newProduct, _id: newId, date: Date.now() }, // Add current date for sorting
    ]);
  };

  const removeProduct = (productId) => {
    setAllProducts((prevProducts) =>
      prevProducts.filter((product) => (product._id || product.id) !== productId)
    );
    // Also remove from cart if it's there
    setCartItems((prevCart) => {
      const newCart = { ...prevCart };
      delete newCart[productId];
      return newCart;
    });
  };

  const registerUser = (email, password) => {
    const userExists = users.some(user => user.email === email);
    if (userExists) {
      return { success: false, message: "User with this email already exists." };
    }
    const newUser = { email, password, role: 'user' }; // Default role 'user'
    setUsers((prevUsers) => [...prevUsers, newUser]);
    return { success: true, message: "Registration successful!" };
  };

  const loginUser = (email, password) => {
    const user = users.find(user => user.email === email && user.password === password); // Simple password check
    if (user) {
      setCurrentUser(user);
      return { success: true, message: "Login successful!" };
    } else {
      return { success: false, message: "Invalid email or password." };
    }
  };

  const logoutUser = () => {
    setCurrentUser(null);
  };

  const emptyCart = () => {
    setCartItems({}); // Clears all items from the cart
  };
 
  const value = {
    allProducts: sortedProducts, // Expose sortedProducts
    cartItems,
    addToCart,
    removeFromCart,
    getTotalCartItems,
    searchQuery,
    setSearchQuery,
    addProduct,
    removeProduct,
    users,
    registerUser,
    currentUser,
    loginUser,
    logoutUser,
    emptyCart,
  };

   return (
    <ShopContext.Provider value={value}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;