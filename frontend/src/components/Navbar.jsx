import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem 2rem',
        backgroundColor: '#1a1a2e',
        color: '#fff',
        flexWrap: 'wrap',
        gap: '1rem',
      }}
    >
      <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
        <Link
          to="/services"
          style={{
            color: '#fff',
            textDecoration: 'none',
            fontWeight: 'bold',
            fontSize: '1.2rem',
          }}
        >
          Quetta Services
        </Link>
        <Link to="/services" style={{ color: '#cbd5e1', textDecoration: 'none' }}>
          Services
        </Link>
        {user?.role === 'provider' && (
          <Link
            to="/provider/services"
            style={{ color: '#cbd5e1', textDecoration: 'none' }}
          >
            My Services
          </Link>
        )}
      </div>

      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        {user ? (
          <>
            <span style={{ fontSize: '0.9rem', color: '#e2e8f0' }}>
              Hello, {user.name} ({user.role})
            </span>
            <Link to="/dashboard" style={{ color: '#cbd5e1', textDecoration: 'none' }}>
              Dashboard
            </Link>
            <button
              onClick={handleLogout}
              style={{
                padding: '0.35rem 1rem',
                cursor: 'pointer',
                backgroundColor: '#e94560',
                color: '#fff',
                border: 'none',
                borderRadius: '4px',
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ color: '#cbd5e1', textDecoration: 'none' }}>
              Login
            </Link>
            <Link to="/register" style={{ color: '#cbd5e1', textDecoration: 'none' }}>
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
