import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Blocks access to any route that requires login
// If not logged in, redirects to /login
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  // While checking token / fetching user, show nothing (or a spinner)
  if (loading) {
    return <div style={{ textAlign: 'center', marginTop: '4rem' }}>Loading...</div>;
  }

  // Not logged in → redirect to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Logged in → render the protected page
  return children;
};

export default ProtectedRoute;
