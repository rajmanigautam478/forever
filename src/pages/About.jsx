import React from "react";

const About = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 md:py-20">
      <div className="max-w-5xl mx-auto text-center bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
          About Our Store
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-4">
          Welcome to our e-commerce store! We are passionate about bringing you
          high-quality products for men, women, and kids. From trendy topwear to
          cozy winterwear, our mission is to provide a seamless shopping
          experience and products that make you feel confident and comfortable.
        </p>
        <p className="text-lg md:text-xl text-gray-600">
          Our commitment is to customer satisfaction. We carefully curate our
          collection to ensure style, comfort, and durability. Shop with us and
          experience the difference!
        </p>
        <button className="mt-8 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          Shop Now
        </button>
      </div>
    </section>
  );
};

export default About;
