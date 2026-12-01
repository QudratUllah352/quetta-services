import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getService } from '../api/serviceApi';
import { useToast } from '../context/ToastContext';

const ServiceDetail = () => {
  const { id } = useParams();
  const { toast } = useToast();

  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetail = async () => {
      setLoading(true);
      try {
        const data = await getService(id);
        setService(data.service);
      } catch (err) {
        toast.error(err.response?.data?.message || 'Failed to load service details');
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [id, toast]);

  const handleBookClick = () => {
    // Booking modal/flow will be wired up in Phase 3
    toast.info('Booking flow will be available in Phase 3.');
  };

  if (loading) {
    return <p style={{ textAlign: 'center', marginTop: '3rem' }}>Loading service...</p>;
  }

  if (!service) {
    return (
      <div style={{ textAlign: 'center', marginTop: '3rem' }}>
        <p>Service not found.</p>
        <Link to="/services">Back to Services</Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '850px', width: '100%', margin: '2rem auto', padding: '0 1.25rem' }}>
      <Link
        to="/services"
        style={{ display: 'inline-block', marginBottom: '1rem', color: '#1a1a2e' }}
      >
        ← Back to Services
      </Link>

      <div
        style={{
          backgroundColor: '#fff',
          border: '1px solid #e2e8f0',
          borderRadius: '8px',
          padding: '2rem',
          boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: '1rem',
            marginBottom: '1rem',
          }}
        >
          <div>
            <span
              style={{
                fontSize: '0.8rem',
                fontWeight: 600,
                backgroundColor: '#e0f2fe',
                color: '#0369a1',
                padding: '0.25rem 0.7rem',
                borderRadius: '999px',
              }}
            >
              {service.category?.name || 'General'}
            </span>
            <h1 style={{ margin: '0.6rem 0 0.25rem 0', fontSize: '1.8rem' }}>{service.title}</h1>
            <p style={{ margin: 0, color: '#64748b' }}>
              Area: {service.area || 'Quetta'} ·{' '}
              {service.reviewCount > 0
                ? `★ ${Number(service.avgRating).toFixed(1)} (${service.reviewCount} reviews)`
                : 'No reviews yet'}
            </p>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#0f172a' }}>
              Rs. {service.price}
            </div>
            <button
              type="button"
              onClick={handleBookClick}
              style={{
                marginTop: '0.6rem',
                padding: '0.6rem 1.4rem',
                backgroundColor: '#e94560',
                color: '#fff',
                border: 'none',
                borderRadius: '6px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Book Service
            </button>
          </div>
        </div>

        {service.images && service.images.length > 0 && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
              gap: '0.75rem',
              marginBottom: '1.25rem',
            }}
          >
            {service.images.map((imgUrl, idx) => (
              <img
                key={idx}
                src={imgUrl}
                alt={`${service.title} ${idx + 1}`}
                style={{
                  width: '100%',
                  height: '150px',
                  objectFit: 'cover',
                  borderRadius: '6px',
                  border: '1px solid #e2e8f0',
                }}
              />
            ))}
          </div>
        )}

        <div style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ marginBottom: '0.4rem' }}>Description</h3>
          <p style={{ margin: 0, whiteSpace: 'pre-line', color: '#334155' }}>
            {service.description}
          </p>
        </div>

        <div
          style={{
            padding: '1rem',
            backgroundColor: '#f8fafc',
            borderRadius: '6px',
            border: '1px solid #e2e8f0',
          }}
        >
          <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.05rem' }}>Provider Details</h3>
          <p style={{ margin: '0.2rem 0' }}>
            <strong>Name:</strong> {service.provider?.name || 'N/A'}
          </p>
          <p style={{ margin: '0.2rem 0' }}>
            <strong>Phone:</strong> {service.provider?.phone || 'Not provided'}
          </p>
          {service.provider?.email && (
            <p style={{ margin: '0.2rem 0' }}>
              <strong>Email:</strong> {service.provider.email}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;
