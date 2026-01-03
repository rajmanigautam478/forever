import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { CiSearch, CiUser, CiShoppingCart, CiMenuBurger, CiSquareRemove } from "react-icons/ci";
import logo from "../assets/logo.png";

import { ShopContext } from "../context/ShopContext"; // Import ShopContext
import Input from './Input'; // Assuming Input component is available in components

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false); // State for search input visibility
  const { getTotalCartItems } = useContext(ShopContext); // Get getTotalCartItems from ShopContext
  const { searchQuery, setSearchQuery } = useContext(ShopContext); // Get searchQuery and setSearchQuery
  const { currentUser, logoutUser } = useContext(ShopContext); // Get currentUser and logoutUser

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
    // Optionally clear search when closing
    if (isSearchOpen) {
      setSearchQuery("");
    }
  };

  const handleLogout = () => {
    logoutUser();
    setIsOpen(false); // Close mobile menu on logout
  };
  
  return (
    <>
      <div className="w-full border-b sticky top-0 bg-white z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Link to="/">
                <img
                  src={logo}
                  alt="logo"
                  className="h-10 w-auto cursor-pointer"
                />
              </Link>
            </div>

            {/* Navigation (Desktop) */}
            <div className="hidden md:flex items-center gap-6">
              <ul className="flex items-center gap-6 font-medium text-black">
                <li className="hover:text-gray-700">
                  <Link to="/">Home</Link>
                </li>

                <li className="hover:text-gray-700">
                  <Link to="/collection">Collection</Link>
                </li>

                <li className="hover:text-gray-700">
                  <Link to="/about">About</Link>
                </li>

                <li className="hover:text-gray-700">
                  <Link to="/contact">Contact</Link>
                </li>
              </ul>

              {currentUser && currentUser.role === 'admin' && (
                <Link to="/admin">
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                    Admin Panel
                  </button>
                </Link>
              )}
            </div>

            {/* Icons (Desktop & Mobile) */}
            <div className="flex items-center gap-4 text-black text-xl">
              <CiSearch className="cursor-pointer" onClick={toggleSearch} />
              
              {currentUser ? (
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-700">Hi, {currentUser.email.split('@')[0]}</span>
                  <button onClick={handleLogout} className="bg-red-500 text-white text-sm px-3 py-1 rounded-lg hover:bg-red-600">
                    Logout
                  </button>
                </div>
              ) : (
                <Link to="/login">
                  <CiUser className="cursor-pointer" />
                </Link>
              )}

              <Link to="/cart">
                <div className="relative cursor-pointer">
                  <CiShoppingCart className="text-2xl text-black" />

                  <span
                    className="absolute -top-2 -right-2 
                    bg-red-600 text-white text-xs 
                    w-5 h-5 flex items-center justify-center 
                    rounded-full"
                  >
                    {getTotalCartItems()}
                  </span>
                </div>
              </Link>

              {/* Mobile menu button */}
              <div className="-mr-2 flex md:hidden">
                <button
                  onClick={toggleMenu}
                  type="button"
                  className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                  aria-controls="mobile-menu"
                  aria-expanded="false"
                >
                  <span className="sr-only">Open main menu</span>
                  {isOpen ? (
                    <CiSquareRemove className="block h-6 w-6" aria-hidden="true" />
                  ) : (
                    <CiMenuBurger className="block h-6 w-6" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </div>
          {/* Search Input (conditionally rendered) */}
          {isSearchOpen && (
            <div className="absolute top-16 left-0 w-full bg-white p-4 border-b shadow-sm z-40">
              <Input
                id="navbar-search"
                name="navbar-search"
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
            </div>
          )}
        </div>
      </div>

      {/* Mobile menu, show/hide based on menu state. */}
      {isOpen && (
        <div className="md:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link
              to="/"
              className="text-black hover:bg-gray-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium"
              onClick={toggleMenu}
            >
              Home
            </Link>
            <Link
              to="/collection"
              className="text-black hover:bg-gray-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium"
              onClick={toggleMenu}
            >
              Collection
            </Link>
            <Link
              to="/about"
              className="text-black hover:bg-gray-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium"
              onClick={toggleMenu}
            >
              About
            </Link>
            <Link
              to="/contact"
              className="text-black hover:bg-gray-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium"
              onClick={toggleMenu}
            >
              Contact
            </Link>
            {currentUser ? (
              <>
                <p className="block py-2 px-3 text-base font-medium text-gray-700">Hi, {currentUser.email.split('@')[0]}</p>
                {currentUser.role === 'admin' && (
                  <Link
                    to="/admin"
                    className="text-black hover:bg-gray-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium"
                    onClick={toggleMenu}
                  >
                    Admin Panel
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="w-full bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 mt-2"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login" onClick={toggleMenu}>
                <button className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 w-full mt-2">
                  Login
                </button>
              </Link>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
