import React, { useContext } from 'react';
import { AuthUserContext } from '../Context/AuthContextApi';
import { Navigate } from 'react-router-dom';

const PublicRoutes = ({ children }) => {
  const { authUser, loading } = useContext(AuthUserContext);

  if (loading) return <div>Loading...</div>; // Prevent flicker

  return authUser ? <Navigate to="/user/profile" /> : children;
};

export default PublicRoutes;
