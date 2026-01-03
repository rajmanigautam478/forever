import React from 'react';

const Orders = () => {
  // Placeholder order data
  const orders = [
    {
      _id: 'ORDER-1001',
      date: '2023-01-15',
      total: 150.75,
      status: 'Delivered',
      items: [
        { name: 'Elegant Summer Dress', quantity: 1, price: 99.99 },
        { name: 'Classic White T-Shirt', quantity: 1, price: 25.00 },
      ],
    },
    {
      _id: 'ORDER-1002',
      date: '2023-02-01',
      total: 75.00,
      status: 'Processing',
      items: [
        { name: 'Denim Jeans', quantity: 1, price: 59.99 },
      ],
    },
    {
      _id: 'ORDER-1003',
      date: '2023-02-10',
      total: 200.50,
      status: 'Shipped',
      items: [
        { name: 'Running Shoes', quantity: 1, price: 120.00 },
        { name: 'Sport Socks', quantity: 2, price: 10.25 },
      ],
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 md:py-20">
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-8 text-center">Your Orders</h1>

      {orders.length === 0 ? (
        <p className="text-center text-gray-600 text-lg">You haven't placed any orders yet.</p>
      ) : (
        <div className="space-y-6">
          {orders.map(order => (
            <div key={order._id} className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 pb-4 border-b border-gray-200">
                <div>
                  <h2 className="text-xl font-bold text-gray-800">Order ID: {order._id}</h2>
                  <p className="text-sm text-gray-600">Date: {order.date}</p>
                </div>
                <div className="mt-2 sm:mt-0">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                    order.status === 'Processing' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {order.status}
                  </span>
                </div>
              </div>

              <div className="mb-4">
                <h3 className="font-semibold text-lg text-gray-700 mb-2">Items:</h3>
                <ul className="list-disc pl-5 space-y-1 text-gray-600">
                  {order.items.map((item, index) => (
                    <li key={index}>
                      {item.name} (x{item.quantity}) - ${item.price.toFixed(2)} each
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                <p className="text-lg font-bold text-gray-800">Total: ${order.total.toFixed(2)}</p>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Orders