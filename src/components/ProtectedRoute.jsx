import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';

const ProtectedRoute = ({ allowedRoles }) => {
  const { currentUser } = useContext(ShopContext);

  if (!currentUser) {
    // User not authenticated, redirect to login page
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && allowedRoles.length > 0 && !allowedRoles.includes(currentUser.role)) {
    // User authenticated but not authorized (wrong role), redirect to home or show access denied
    return <Navigate to="/" replace />; // Or a custom "Access Denied" page
  }

  // User is authenticated and authorized, render the child routes
  return <Outlet />;
};

export default ProtectedRoute;
