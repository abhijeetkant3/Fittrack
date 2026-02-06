
import React from 'react';
import { Navigate } from 'react-router-dom';

const Index: React.FC = () => {
  // Redirect to dashboard on index route with a more descriptive redirect component
  return <Navigate to="/dashboard" replace />;
};

export default Index;
