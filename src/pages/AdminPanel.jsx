import React from 'react';
import { useState } from 'react';
import AddProduct from '../components/admin/AddProduct';
import ListProduct from '../components/admin/ListProduct';

const AdminPanel = () => {
  const [selectedComponent, setSelectedComponent] = useState('listProduct'); // Default to list products

  return (
    <div className="flex min-h-[calc(100vh-64px)]">
      {/* Sidebar */}
      <div className="w-64 bg-gray-800 text-white p-4">
        <h2 className="text-2xl font-bold mb-6">Admin Dashboard</h2>
        <nav>
          <ul>
            <li className="mb-2">
              <button
                onClick={() => setSelectedComponent('addProduct')}
                className={`w-full text-left block py-2 px-4 rounded ${
                  selectedComponent === 'addProduct' ? 'bg-gray-700' : 'hover:bg-gray-700'
                }`}
              >
                Add Product
              </button>
            </li>
            <li className="mb-2">
              <button
                onClick={() => setSelectedComponent('listProduct')}
                className={`w-full text-left block py-2 px-4 rounded ${
                  selectedComponent === 'listProduct' ? 'bg-gray-700' : 'hover:bg-gray-700'
                }`}
              >
                List Products
              </button>
            </li>
            <li className="mb-2">
              {/* Future admin sections could go here */}
              <a href="#" className="block py-2 px-4 rounded hover:bg-gray-700 opacity-50 cursor-not-allowed">Orders (Soon)</a>
            </li>
            <li className="mb-2">
              <a href="#" className="block py-2 px-4 rounded hover:bg-gray-700 opacity-50 cursor-not-allowed">Users (Soon)</a>
            </li>
          </ul>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 bg-gray-100">
        {selectedComponent === 'addProduct' && <AddProduct />}
        {selectedComponent === 'listProduct' && <ListProduct />}
        {selectedComponent === 'dashboard' && (
            <>
                <h1 className="text-3xl font-bold text-gray-800 mb-6">Welcome to Admin Panel</h1>
                <p className="text-gray-600">Select an option from the sidebar to manage your store.</p>
            </>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
