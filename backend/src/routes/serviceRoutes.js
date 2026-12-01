const express = require('express');
const router = express.Router();

const {
  getServices,
  getMyServices,
  getServiceById,
  createService,
  updateService,
  deleteService,
} = require('../controllers/serviceController');

const auth = require('../middleware/auth');
const requireRole = require('../middleware/requireRole');

// Public list
router.get('/', getServices);

// Provider's own services (must be placed BEFORE /:id)
router.get('/mine', auth, requireRole('provider'), getMyServices);

// Public single service
router.get('/:id', getServiceById);

// Protected mutations
router.post('/', auth, requireRole('provider'), createService);
router.put('/:id', auth, requireRole('provider', 'admin'), updateService);
router.delete('/:id', auth, requireRole('provider', 'admin'), deleteService);

module.exports = router;
