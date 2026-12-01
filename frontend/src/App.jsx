import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import ProviderServices from './pages/ProviderServices';
import ServiceForm from './pages/ServiceForm';

const Dashboard = () => (
  <h2 style={{ padding: '2rem' }}>Welcome to Dashboard</h2>
);

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:id" element={<ServiceDetail />} />

        {/* Authenticated routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Provider routes */}
        <Route
          path="/provider/services"
          element={
            <ProtectedRoute roles={['provider']}>
              <ProviderServices />
            </ProtectedRoute>
          }
        />
        <Route
          path="/provider/services/new"
          element={
            <ProtectedRoute roles={['provider']}>
              <ServiceForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/provider/services/:id/edit"
          element={
            <ProtectedRoute roles={['provider']}>
              <ServiceForm />
            </ProtectedRoute>
          }
        />

        {/* Default redirect */}
        <Route path="/" element={<Navigate to="/services" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
