import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { getMyServices, deleteService } from '../api/serviceApi';
import { useToast } from '../context/ToastContext';

const ProviderServices = () => {
  const { toast } = useToast();

  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const fetchMine = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getMyServices();
      setServices(data.services || []);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to load your services');
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    fetchMine();
  }, [fetchMine]);

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete "${title}"?`)) return;

    setDeletingId(id);
    try {
      await deleteService(id);
      setServices((prev) => prev.filter((item) => item._id !== id));
      toast.success('Service deleted successfully');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete service');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div style={{ maxWidth: '1050px', width: '100%', margin: '2rem auto', padding: '0 1.25rem' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1.5rem',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <h2 style={{ margin: 0 }}>My Services</h2>
        <Link
          to="/provider/services/new"
          style={{
            padding: '0.55rem 1.1rem',
            backgroundColor: '#1a1a2e',
            color: '#fff',
            textDecoration: 'none',
            borderRadius: '6px',
            fontWeight: 500,
          }}
        >
          + New Service
        </Link>
      </div>

      {loading ? (
        <p>Loading your services...</p>
      ) : services.length === 0 ? (
        <div
          style={{
            backgroundColor: '#fff',
            padding: '2rem',
            borderRadius: '8px',
            border: '1px solid #e2e8f0',
            textAlign: 'center',
          }}
        >
          <p style={{ marginBottom: '1rem', color: '#64748b' }}>
            You haven&apos;t created any services yet.
          </p>
          <Link to="/provider/services/new">Create your first service</Link>
        </div>
      ) : (
        <div
          style={{
            overflowX: 'auto',
            backgroundColor: '#fff',
            borderRadius: '8px',
            border: '1px solid #e2e8f0',
          }}
        >
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ backgroundColor: '#f1f5f9', borderBottom: '1px solid #e2e8f0' }}>
                <th style={{ padding: '0.85rem 1rem' }}>Title</th>
                <th style={{ padding: '0.85rem 1rem' }}>Category</th>
                <th style={{ padding: '0.85rem 1rem' }}>Price</th>
                <th style={{ padding: '0.85rem 1rem' }}>Area</th>
                <th style={{ padding: '0.85rem 1rem' }}>Status</th>
                <th style={{ padding: '0.85rem 1rem' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {services.map((service) => (
                <tr key={service._id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                  <td style={{ padding: '0.85rem 1rem', fontWeight: 500 }}>
                    <Link
                      to={`/services/${service._id}`}
                      style={{ color: '#0f172a', textDecoration: 'none' }}
                    >
                      {service.title}
                    </Link>
                  </td>
                  <td style={{ padding: '0.85rem 1rem' }}>
                    {service.category?.name || 'N/A'}
                  </td>
                  <td style={{ padding: '0.85rem 1rem' }}>Rs. {service.price}</td>
                  <td style={{ padding: '0.85rem 1rem' }}>{service.area || 'Quetta'}</td>
                  <td style={{ padding: '0.85rem 1rem' }}>
                    <span
                      style={{
                        fontSize: '0.8rem',
                        padding: '0.2rem 0.55rem',
                        borderRadius: '999px',
                        backgroundColor: service.isActive ? '#dcfce7' : '#fee2e2',
                        color: service.isActive ? '#166534' : '#991b1b',
                      }}
                    >
                      {service.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td style={{ padding: '0.85rem 1rem' }}>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <Link
                        to={`/provider/services/${service._id}/edit`}
                        style={{
                          padding: '0.35rem 0.75rem',
                          backgroundColor: '#2563eb',
                          color: '#fff',
                          textDecoration: 'none',
                          borderRadius: '4px',
                          fontSize: '0.85rem',
                        }}
                      >
                        Edit
                      </Link>
                      <button
                        type="button"
                        disabled={deletingId === service._id}
                        onClick={() => handleDelete(service._id, service.title)}
                        style={{
                          padding: '0.35rem 0.75rem',
                          backgroundColor: '#dc2626',
                          color: '#fff',
                          border: 'none',
                          borderRadius: '4px',
                          fontSize: '0.85rem',
                          cursor: 'pointer',
                        }}
                      >
                        {deletingId === service._id ? 'Deleting...' : 'Delete'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ProviderServices;
