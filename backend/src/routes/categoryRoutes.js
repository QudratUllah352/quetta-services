const express = require('express');
const router = express.Router();

const { getCategories, createCategory } = require('../controllers/categoryController');
const auth = require('../middleware/auth');
const requireRole = require('../middleware/requireRole');

router.get('/', getCategories);
router.post('/', auth, requireRole('admin'), createCategory);

module.exports = router;
