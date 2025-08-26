import React, { useContext } from 'react';
import { AuthUserContext } from '../Context/AuthContextApi';
import { Navigate } from 'react-router-dom';

const PrivateRoutes = ({ children }) => {
  const { authUser, loading } = useContext(AuthUserContext);

  if (loading) return <div>Loading...</div>; // Prevent flicker

  return authUser ? children : <Navigate to="/auth/login" />;
};

export default PrivateRoutes;
