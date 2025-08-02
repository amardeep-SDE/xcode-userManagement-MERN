import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

// Protected Route – For authenticated users, optionally role-based
export const ProtectedRoute = ({ children, role }) => {
  const { accessToken, user } = useSelector((state) => state.auth);

  if (!accessToken) return <Navigate to="/login" />;

  // If role is required and doesn't match user's role
  if (role && user?.role !== role) {
    return <Navigate to="/unauthorized" />;
  }

  return children;
};

// Public Route – For guests only (not logged in)
export const PublicRoute = ({ children }) => {
  const { accessToken } = useSelector((state) => state.auth);
  return accessToken ? <Navigate to="/dashboard" /> : children;
};
