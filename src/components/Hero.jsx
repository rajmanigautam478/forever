import React from 'react'
import { assets } from "../assets/assets.js";

const Hero = () => {
  return (
   <>
<section className="w-full min-h-[calc(100vh-64px)] flex items-center py-10 sm:py-16 md:py-20">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col md:flex-row items-center justify-between">
    
    {/* Left Content */}
    <div className="w-full md:w-1/2 flex flex-col justify-center space-y-4 text-center md:text-left mb-8 md:mb-0">
      <div className="flex items-center space-x-2">
        <span className="w-8 h-[2px] bg-black"></span>
        <span className="font-semibold text-2xl">Our Best Seller</span>
      </div>
      <h1 className="font-bold text-4xl sm:text-5xl md:text-6xl leading-tight">Latest Arrival</h1>
     <button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-md text-lg">
  Shop Now
</button>

    </div>

    {/* Right Image */}
    <div className="w-full md:w-1/2 flex justify-center items-center">
      <img 
        src={assets.hero_img} 
        alt="Hero" 
        className="max-w-full h-auto object-contain" 
      />
    </div>
    
  </div>
</section>


   </>
  )
}

export default Hero