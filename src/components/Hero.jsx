import React from 'react'
import { assets } from "../assets/assets.js";

const Hero = () => {
  return (
   <>
<section className="w-full h-screen">
  <div className="max-w-7xl mx-auto px-4 h-full flex items-center">
    
    {/* Left Content */}
    <div className="w-1/2 flex flex-col justify-center space-y-4">
      <div className="flex items-center space-x-2">
        <span className="w-8 h-[2px] bg-black"></span>
        <span className="font-semibold text-2xl">Our Best Seller</span>
      </div>
      <h1 className="font-bold text-5xl md:text-4xl">Latest Arrival</h1>
     <button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-md text-lg">
  Shop Now
</button>

    </div>

    {/* Right Image */}
    <div className="w-1/2 flex justify-center items-center">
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