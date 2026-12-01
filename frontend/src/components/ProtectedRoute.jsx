import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Blocks access to routes requiring authentication and optional specific roles
const ProtectedRoute = ({ children, roles }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div style={{ textAlign: 'center', marginTop: '4rem' }}>Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (roles && roles.length > 0 && !roles.includes(user.role)) {
    return <Navigate to="/services" replace />;
  }

  return children;
};

export default ProtectedRoute;
