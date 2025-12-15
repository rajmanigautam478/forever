import React from 'react'
import { CiSearch } from "react-icons/ci";
import { CiUser } from "react-icons/ci";
import { CiShoppingCart } from "react-icons/ci";



import logo from '../assets/logo.png'

const Navbar = () => {
  return (
  <>
  <div className="w-full ">
    <div className="max-w-7xl mx-auto px-4">
      <div className="flex items-center justify-between h-16">
        
        
        <div className="flex items-center">
          <img src={logo} alt="logo" className="h-10 w-auto" />
        </div>

        
        <div className="flex items-center gap-6">
          <ul className="flex items-center gap-6 font-medium text-black">
            <l className="cursor-pointer hover:text-gray-700">Home</l>
            <li className="cursor-pointer hover:text-gray-700">Collection</li>
            <li className="cursor-pointer hover:text-gray-700">About</li>
            <li className="cursor-pointer hover:text-gray-700">Contact</li>
          </ul>

          <button className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800">
            Admin Panel
          </button>
        </div>

        
        <div className="flex items-center gap-4 text-black text-xl cursor-pointer">
          <CiSearch />
          <CiUser />
          <div className="relative cursor-pointer">
      <CiShoppingCart className="text-2xl text-black" />

      
        <span className="absolute -top-2 -right-2 
          bg-red-600 text-white text-xs 
          w-5 h-5 flex items-center justify-center 
          rounded-full">
          1
        </span>
      
    </div>
        </div>

      </div>
    </div>
  </div>
</>

 

  )
}

export default Navbar