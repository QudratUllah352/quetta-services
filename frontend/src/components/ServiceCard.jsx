import { Link } from 'react-router-dom';

const ServiceCard = ({ service }) => {
  const categoryName = service.category?.name || 'General';
  const ratingText =
    service.reviewCount > 0
      ? `★ ${Number(service.avgRating).toFixed(1)} (${service.reviewCount})`
      : '★ No reviews yet';

  return (
    <div
      style={{
        backgroundColor: '#fff',
        border: '1px solid #e2e8f0',
        borderRadius: '8px',
        padding: '1.25rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '0.75rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
      }}
    >
      <div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.5rem',
            marginBottom: '0.5rem',
          }}
        >
          <span
            style={{
              fontSize: '0.75rem',
              fontWeight: 600,
              backgroundColor: '#e0f2fe',
              color: '#0369a1',
              padding: '0.2rem 0.6rem',
              borderRadius: '999px',
            }}
          >
            {categoryName}
          </span>
          <span style={{ fontSize: '0.85rem', color: '#ca8a04', fontWeight: 600 }}>
            {ratingText}
          </span>
        </div>

        <h3 style={{ margin: '0 0 0.35rem 0', fontSize: '1.1rem', color: '#0f172a' }}>
          {service.title}
        </h3>

        <p style={{ margin: 0, fontSize: '0.9rem', color: '#64748b' }}>
          Area: {service.area || 'Quetta'}
        </p>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingTop: '0.75rem',
          borderTop: '1px solid #f1f5f9',
        }}
      >
        <span style={{ fontWeight: 'bold', fontSize: '1.05rem', color: '#0f172a' }}>
          Rs. {service.price}
        </span>
        <Link
          to={`/services/${service._id}`}
          style={{
            padding: '0.4rem 0.9rem',
            backgroundColor: '#1a1a2e',
            color: '#fff',
            textDecoration: 'none',
            borderRadius: '4px',
            fontSize: '0.875rem',
          }}
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default ServiceCard;
