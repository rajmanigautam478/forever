import React, { useState, useContext } from 'react';
import { ShopContext } from '../../context/ShopContext';
import Input from '../Input'; // Assuming Input component is in ../Input

const AddProduct = () => {
  const { addProduct } = useContext(ShopContext);
  const [productData, setProductData] = useState({
    name: '',
    description: '',
    price: '',
    image: '', // Will store a URL or path for simplicity
    category: 'Women', // Default category
    subCategory: 'Topwear', // Default subCategory
    bestseller: false,
    sizes: [], // Empty array for sizes
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProductData((prevData) => ({
      ...prevData,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSizeChange = (e) => {
    const { value, checked } = e.target;
    setProductData((prevData) => {
      const newSizes = checked
        ? [...prevData.sizes, value]
        : prevData.sizes.filter((size) => size !== value);
      return { ...prevData, sizes: newSizes };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simple validation
    if (!productData.name || !productData.price || !productData.image) {
      alert("Please fill in required fields: Name, Price, Image.");
      return;
    }
    addProduct(productData);
    alert('Product added successfully!');
    // Reset form
    setProductData({
      name: '',
      description: '',
      price: '',
      image: '',
      category: 'Women',
      subCategory: 'Topwear',
      bestseller: false,
      sizes: [],
    });
  };

  return (
    <div className="p-8 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Add New Product</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          label="Product Name"
          id="name"
          name="name"
          type="text"
          value={productData.name}
          onChange={handleChange}
          required
        />
        <div className="mb-4">
          <label htmlFor="description" className="block text-gray-700 text-sm font-bold mb-2">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            rows="4"
            value={productData.description}
            onChange={handleChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ease-in-out"
            required
          ></textarea>
        </div>
        <Input
          label="Price"
          id="price"
          name="price"
          type="number"
          value={productData.price}
          onChange={handleChange}
          required
        />
        <Input
          label="Image URL"
          id="image"
          name="image"
          type="text"
          value={productData.image}
          onChange={handleChange}
          placeholder="e.g., https://via.placeholder.com/600x600"
          required
        />

        <div>
          <label htmlFor="category" className="block text-gray-700 text-sm font-bold mb-2">
            Category
          </label>
          <select
            id="category"
            name="category"
            value={productData.category}
            onChange={handleChange}
            className="shadow border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="Women">Women</option>
            <option value="Men">Men</option>
            <option value="Kids">Kids</option>
          </select>
        </div>

        <div>
          <label htmlFor="subCategory" className="block text-gray-700 text-sm font-bold mb-2">
            SubCategory
          </label>
          <select
            id="subCategory"
            name="subCategory"
            value={productData.subCategory}
            onChange={handleChange}
            className="shadow border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="Topwear">Topwear</option>
            <option value="Bottomwear">Bottomwear</option>
            <option value="Winterwear">Winterwear</option>
          </select>
        </div>

        <div>
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Sizes
          </label>
          <div className="flex gap-4">
            {['S', 'M', 'L', 'XL', 'XXL'].map((size) => (
              <label key={size} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="sizes"
                  value={size}
                  checked={productData.sizes.includes(size)}
                  onChange={handleSizeChange}
                  className="form-checkbox h-5 w-5 text-blue-600 rounded"
                />
                {size}
              </label>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="bestseller"
            name="bestseller"
            checked={productData.bestseller}
            onChange={handleChange}
            className="form-checkbox h-5 w-5 text-blue-600 rounded"
          />
          <label htmlFor="bestseller" className="text-gray-700 text-sm font-bold">
            Bestseller
          </label>
        </div>

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-green-700 transition"
        >
          Add Product
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
