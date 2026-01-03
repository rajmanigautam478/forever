import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Login from './pages/Login.jsx'
import Order from './pages/Orders.jsx'
import PlaceOrder from './pages/PlaceOrder.jsx'
import Product from './pages/Product.jsx'
import Contact from './pages/Contact.jsx'
import Cart from './pages/Cart.jsx'
import Collection from './pages/Collection.jsx'
import Aisha from './pages/Aisha.jsx' // Import Aisha component
import AdminPanel from './pages/AdminPanel.jsx'; // Import AdminPanel component
import Signup from './pages/Signup.jsx'; // Import Signup component
import ProtectedRoute from './components/ProtectedRoute.jsx'; // Import ProtectedRoute component

const App = () => {
  return (

    
    <div className="min-h-screen flex flex-col font-sans bg-gray-50">

<Navbar/>
      <Routes>

        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/login' element={<Login />} />
        <Route path='/order' element={<Order />} />
        <Route path='/placeorder' element={<PlaceOrder />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/collection' element={<Collection />} />
        <Route path='/product/:id' element={<Aisha />} /> {/* Dynamic route for Aisha page */}
        <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
          <Route path='/admin' element={<AdminPanel />} /> {/* Admin panel route */}
        </Route>
        <Route path='/signup' element={<Signup />} /> {/* Signup page route */}

      </Routes>
    </div>
  )
}

export default App
