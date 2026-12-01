import { useState, useEffect, useCallback } from 'react';
import { getServices, getCategories } from '../api/serviceApi';
import { useToast } from '../context/ToastContext';
import ServiceCard from '../components/ServiceCard';

const Services = () => {
  const { toast } = useToast();

  const [services, setServices] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await getCategories();
        setCategories(data.categories || []);
      } catch (err) {
        toast.error(err.response?.data?.message || 'Failed to load categories');
      }
    };
    loadCategories();
  }, [toast]);

  const fetchServices = useCallback(
    async (targetPage = page) => {
      setLoading(true);
      try {
        const params = { page: targetPage, limit: 9 };
        if (search.trim()) params.search = search.trim();
        if (category) params.category = category;
        if (minPrice !== '') params.minPrice = minPrice;
        if (maxPrice !== '') params.maxPrice = maxPrice;

        const data = await getServices(params);
        setServices(data.services || []);
        setPage(data.page || 1);
        setTotalPages(data.totalPages || 1);
        setTotal(data.total || 0);
      } catch (err) {
        toast.error(err.response?.data?.message || 'Failed to load services');
      } finally {
        setLoading(false);
      }
    },
    [search, category, minPrice, maxPrice, page, toast]
  );

  useEffect(() => {
    fetchServices(page);
  }, [fetchServices, page]);

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    if (page !== 1) {
      setPage(1);
    } else {
      fetchServices(1);
    }
  };

  const handleReset = () => {
    setSearch('');
    setCategory('');
    setMinPrice('');
    setMaxPrice('');
    setPage(1);
  };

  return (
    <div style={{ maxWidth: '1100px', width: '100%', margin: '2rem auto', padding: '0 1.25rem' }}>
      <h2 style={{ marginBottom: '1rem' }}>Browse Services ({total})</h2>

      {/* Search & Filter Bar */}
      <form
        onSubmit={handleFilterSubmit}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '0.75rem',
          backgroundColor: '#fff',
          padding: '1rem',
          borderRadius: '8px',
          border: '1px solid #e2e8f0',
          marginBottom: '1.5rem',
        }}
      >
        <input
          type="text"
          placeholder="Search services..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #cbd5e1' }}
        />

        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setPage(1);
          }}
          style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #cbd5e1' }}
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat._id} value={cat._id}>
              {cat.name}
            </option>
          ))}
        </select>

        <input
          type="number"
          min="0"
          placeholder="Min Price"
          value={minPrice}
          onChange={(e) => {
            setMinPrice(e.target.value);
            setPage(1);
          }}
          style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #cbd5e1' }}
        />

        <input
          type="number"
          min="0"
          placeholder="Max Price"
          value={maxPrice}
          onChange={(e) => {
            setMaxPrice(e.target.value);
            setPage(1);
          }}
          style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #cbd5e1' }}
        />

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            type="submit"
            style={{
              flex: 1,
              padding: '0.5rem 0.75rem',
              backgroundColor: '#1a1a2e',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          >
            Search
          </button>
          <button
            type="button"
            onClick={handleReset}
            style={{
              padding: '0.5rem 0.75rem',
              backgroundColor: '#e2e8f0',
              color: '#1e293b',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          >
            Reset
          </button>
        </div>
      </form>

      {/* Services Grid */}
      {loading ? (
        <p style={{ textAlign: 'center', padding: '2rem' }}>Loading services...</p>
      ) : services.length === 0 ? (
        <p style={{ textAlign: 'center', padding: '2rem', color: '#64748b' }}>
          No services found matching your filters.
        </p>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {services.map((service) => (
            <ServiceCard key={service._id} service={service} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '0.5rem',
            marginTop: '2rem',
            flexWrap: 'wrap',
          }}
        >
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            style={{
              padding: '0.45rem 0.9rem',
              borderRadius: '4px',
              border: '1px solid #cbd5e1',
              backgroundColor: page <= 1 ? '#f1f5f9' : '#fff',
              cursor: page <= 1 ? 'not-allowed' : 'pointer',
            }}
          >
            Previous
          </button>

          {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => (
            <button
              key={pageNum}
              type="button"
              onClick={() => setPage(pageNum)}
              style={{
                padding: '0.45rem 0.8rem',
                borderRadius: '4px',
                border: '1px solid #cbd5e1',
                backgroundColor: pageNum === page ? '#1a1a2e' : '#fff',
                color: pageNum === page ? '#fff' : '#1e293b',
                cursor: 'pointer',
              }}
            >
              {pageNum}
            </button>
          ))}

          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            style={{
              padding: '0.45rem 0.9rem',
              borderRadius: '4px',
              border: '1px solid #cbd5e1',
              backgroundColor: page >= totalPages ? '#f1f5f9' : '#fff',
              cursor: page >= totalPages ? 'not-allowed' : 'pointer',
            }}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Services;
