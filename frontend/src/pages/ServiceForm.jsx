import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  getCategories,
  getService,
  createService,
  updateService,
} from '../api/serviceApi';
import { useToast } from '../context/ToastContext';

const ServiceForm = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { toast } = useToast();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(isEdit);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    price: '',
    area: '',
    images: '',
    isActive: true,
  });

  useEffect(() => {
    const loadInitialData = async () => {
      try {
        const catData = await getCategories();
        setCategories(catData.categories || []);

        if (isEdit) {
          const svcData = await getService(id);
          const svc = svcData.service;
          setFormData({
            title: svc.title || '',
            category: svc.category?._id || svc.category || '',
            description: svc.description || '',
            price: svc.price ?? '',
            area: svc.area || '',
            images: Array.isArray(svc.images) ? svc.images.join(', ') : '',
            isActive: svc.isActive ?? true,
          });
        }
      } catch (err) {
        toast.error(err.response?.data?.message || 'Failed to load form data');
      } finally {
        setLoading(false);
      }
    };

    loadInitialData();
  }, [id, isEdit, toast]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const payload = {
      title: formData.title.trim(),
      category: formData.category,
      description: formData.description.trim(),
      price: Number(formData.price),
      area: formData.area.trim(),
      images: formData.images
        .split(',')
        .map((url) => url.trim())
        .filter(Boolean),
    };

    if (isEdit) {
      payload.isActive = formData.isActive;
    }

    try {
      if (isEdit) {
        await updateService(id, payload);
        toast.success('Service updated successfully');
      } else {
        await createService(payload);
        toast.success('Service created successfully');
      }
      navigate('/provider/services');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save service');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <p style={{ textAlign: 'center', marginTop: '3rem' }}>Loading service...</p>;
  }

  return (
    <div style={{ maxWidth: '600px', width: '100%', margin: '2rem auto', padding: '0 1.25rem' }}>
      <Link
        to="/provider/services"
        style={{ display: 'inline-block', marginBottom: '1rem', color: '#1a1a2e' }}
      >
        ← Back to My Services
      </Link>

      <div
        style={{
          backgroundColor: '#fff',
          padding: '2rem',
          borderRadius: '8px',
          border: '1px solid #e2e8f0',
        }}
      >
        <h2 style={{ marginTop: 0, marginBottom: '1.25rem' }}>
          {isEdit ? 'Edit Service' : 'Create New Service'}
        </h2>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.35rem', fontWeight: 500 }}>
              Title
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="e.g. Emergency Pipe Repair"
              style={{ width: '100%', padding: '0.55rem', borderRadius: '4px', border: '1px solid #cbd5e1' }}
            />
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.35rem', fontWeight: 500 }}>
              Category
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              style={{ width: '100%', padding: '0.55rem', borderRadius: '4px', border: '1px solid #cbd5e1' }}
            >
              <option value="">Select a category</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.35rem', fontWeight: 500 }}>
              Description
            </label>
            <textarea
              name="description"
              rows={4}
              value={formData.description}
              onChange={handleChange}
              required
              placeholder="Describe what your service includes..."
              style={{ width: '100%', padding: '0.55rem', borderRadius: '4px', border: '1px solid #cbd5e1' }}
            />
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '1rem',
              marginBottom: '1rem',
            }}
          >
            <div>
              <label style={{ display: 'block', marginBottom: '0.35rem', fontWeight: 500 }}>
                Price (Rs.)
              </label>
              <input
                type="number"
                name="price"
                min="0"
                value={formData.price}
                onChange={handleChange}
                required
                style={{ width: '100%', padding: '0.55rem', borderRadius: '4px', border: '1px solid #cbd5e1' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.35rem', fontWeight: 500 }}>
                Area
              </label>
              <input
                type="text"
                name="area"
                value={formData.area}
                onChange={handleChange}
                placeholder="e.g. Satellite Town"
                style={{ width: '100%', padding: '0.55rem', borderRadius: '4px', border: '1px solid #cbd5e1' }}
              />
            </div>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.35rem', fontWeight: 500 }}>
              Image URLs (comma-separated, optional)
            </label>
            <input
              type="text"
              name="images"
              value={formData.images}
              onChange={handleChange}
              placeholder="https://example.com/img1.jpg, https://example.com/img2.jpg"
              style={{ width: '100%', padding: '0.55rem', borderRadius: '4px', border: '1px solid #cbd5e1' }}
            />
          </div>

          {isEdit && (
            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  name="isActive"
                  checked={formData.isActive}
                  onChange={handleChange}
                />
                <span>Service is active and visible to clients</span>
              </label>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            style={{
              padding: '0.65rem 1.5rem',
              backgroundColor: '#1a1a2e',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: 500,
            }}
          >
            {submitting ? 'Saving...' : isEdit ? 'Update Service' : 'Create Service'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ServiceForm;
