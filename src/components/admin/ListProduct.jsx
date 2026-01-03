import React, { useContext } from 'react';
import { ShopContext } from '../../context/ShopContext';
import { assets } from '../../assets/assets'; // Assuming cross_icon is here

const ListProduct = () => {
  const { allProducts, removeProduct } = useContext(ShopContext);

  return (
    <div className="p-8 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">All Products List</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200">
          <thead>
            <tr>
              <th className="py-3 px-6 text-left bg-gray-50 border-b border-gray-200 text-sm font-medium text-gray-500 uppercase tracking-wider">
                Product
              </th>
              <th className="py-3 px-6 text-left bg-gray-50 border-b border-gray-200 text-sm font-medium text-gray-500 uppercase tracking-wider">
                Title
              </th>
              <th className="py-3 px-6 text-left bg-gray-50 border-b border-gray-200 text-sm font-medium text-gray-500 uppercase tracking-wider">
                Old Price
              </th>
              <th className="py-3 px-6 text-left bg-gray-50 border-b border-gray-200 text-sm font-medium text-gray-500 uppercase tracking-wider">
                New Price
              </th>
              <th className="py-3 px-6 text-left bg-gray-50 border-b border-gray-200 text-sm font-medium text-gray-500 uppercase tracking-wider">
                Category
              </th>
              <th className="py-3 px-6 text-left bg-gray-50 border-b border-gray-200 text-sm font-medium text-gray-500 uppercase tracking-wider">
                Remove
              </th>
            </tr>
          </thead>
          <tbody>
            {allProducts.map((product) => (
              <tr key={product._id} className="hover:bg-gray-50">
                <td className="py-4 px-6 border-b border-gray-200">
                  <img
                    src={Array.isArray(product.image) ? product.image[0] : product.image}
                    alt={product.name}
                    className="h-12 w-12 object-cover rounded-md"
                  />
                </td>
                <td className="py-4 px-6 border-b border-gray-200 text-sm font-medium text-gray-900">
                  {product.name}
                </td>
                <td className="py-4 px-6 border-b border-gray-200 text-sm text-gray-500">
                  ₹{product.price} {/* Assuming old price is the same as current price for now */}
                </td>
                <td className="py-4 px-6 border-b border-gray-200 text-sm text-gray-500">
                  ₹{product.price}
                </td>
                <td className="py-4 px-6 border-b border-gray-200 text-sm text-gray-500">
                  {product.category}
                </td>
                <td className="py-4 px-6 border-b border-gray-200">
                  <img
                    src={assets.cross_icon}
                    onClick={() => removeProduct(product._id || product.id)}
                    className="h-6 w-6 cursor-pointer"
                    alt="Remove"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ListProduct;
