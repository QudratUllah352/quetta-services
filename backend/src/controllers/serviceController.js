const mongoose = require('mongoose');
const Service = require('../models/Service');
const Category = require('../models/Category');

// @desc    Get all active services with search, filter, and pagination
// @route   GET /api/services
// @access  Public
const getServices = async (req, res) => {
  try {
    const {
      search,
      category,
      minPrice,
      maxPrice,
      page = 1,
      limit = 10,
    } = req.query;

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10) || 10));
    const skip = (pageNum - 1) * limitNum;

    const filter = { isActive: true };

    if (search && search.trim()) {
      filter.$text = { $search: search.trim() };
    }

    if (category) {
      if (!mongoose.Types.ObjectId.isValid(category)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid category ID',
        });
      }
      filter.category = category;
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      const priceRange = {};
      if (minPrice !== undefined && minPrice !== '' && !Number.isNaN(Number(minPrice))) {
        priceRange.$gte = Number(minPrice);
      }
      if (maxPrice !== undefined && maxPrice !== '' && !Number.isNaN(Number(maxPrice))) {
        priceRange.$lte = Number(maxPrice);
      }
      if (Object.keys(priceRange).length > 0) {
        filter.price = priceRange;
      }
    }

    const [services, total] = await Promise.all([
      Service.find(filter)
        .populate('provider', 'name phone')
        .populate('category', 'name')
        .skip(skip)
        .limit(limitNum)
        .sort({ createdAt: -1 }),
      Service.countDocuments(filter),
    ]);

    const totalPages = Math.ceil(total / limitNum);

    return res.status(200).json({
      services,
      page: pageNum,
      totalPages,
      total,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Server error fetching services',
    });
  }
};

// @desc    Get logged-in provider's own services
// @route   GET /api/services/mine
// @access  Private (Provider)
const getMyServices = async (req, res) => {
  try {
    const services = await Service.find({ provider: req.user._id })
      .populate('category', 'name slug')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      services,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Server error fetching your services',
    });
  }
};

// @desc    Get single service by ID with provider info
// @route   GET /api/services/:id
// @access  Public
const getServiceById = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(404).json({
        success: false,
        message: 'Service not found',
      });
    }

    const service = await Service.findById(req.params.id)
      .populate('provider', 'name phone email')
      .populate('category', 'name slug');

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found',
      });
    }

    return res.status(200).json({
      success: true,
      service,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Server error fetching service',
    });
  }
};

// @desc    Create a new service
// @route   POST /api/services
// @access  Private (Provider)
const createService = async (req, res) => {
  try {
    const { category, title, description, price, area, images } = req.body;

    if (!category || !title || !description || price === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Please provide category, title, description, and price',
      });
    }

    if (!mongoose.Types.ObjectId.isValid(category)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid category ID',
      });
    }

    const categoryDoc = await Category.findById(category);
    if (!categoryDoc) {
      return res.status(404).json({
        success: false,
        message: 'Category not found',
      });
    }

    const service = await Service.create({
      provider: req.user._id,
      category,
      title,
      description,
      price,
      area: area || '',
      images: Array.isArray(images) ? images : [],
    });

    const populated = await Service.findById(service._id)
      .populate('provider', 'name phone')
      .populate('category', 'name');

    return res.status(201).json({
      success: true,
      service: populated,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message || 'Error creating service',
    });
  }
};

// Helper to load a service by ID and verify owner/admin access
const loadAndAuthorizeService = async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    res.status(404).json({ success: false, message: 'Service not found' });
    return null;
  }

  const service = await Service.findById(req.params.id);
  if (!service) {
    res.status(404).json({ success: false, message: 'Service not found' });
    return null;
  }

  if (
    service.provider.toString() !== req.user._id.toString() &&
    req.user.role !== 'admin'
  ) {
    res.status(403).json({
      success: false,
      message: 'Forbidden: You do not own this service',
    });
    return null;
  }

  return service;
};

// @desc    Update a service
// @route   PUT /api/services/:id
// @access  Private (Owner or Admin)
const updateService = async (req, res) => {
  try {
    const service = await loadAndAuthorizeService(req, res);
    if (!service) return;

    const allowedFields = ['category', 'title', 'description', 'price', 'area', 'images', 'isActive'];
    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (updates.category) {
      if (!mongoose.Types.ObjectId.isValid(updates.category)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid category ID',
        });
      }
      const categoryDoc = await Category.findById(updates.category);
      if (!categoryDoc) {
        return res.status(404).json({
          success: false,
          message: 'Category not found',
        });
      }
    }

    const updatedService = await Service.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { returnDocument: 'after', runValidators: true }
    )
      .populate('provider', 'name phone')
      .populate('category', 'name');

    return res.status(200).json({
      success: true,
      service: updatedService,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message || 'Error updating service',
    });
  }
};

// @desc    Delete a service
// @route   DELETE /api/services/:id
// @access  Private (Owner or Admin)
const deleteService = async (req, res) => {
  try {
    const service = await loadAndAuthorizeService(req, res);
    if (!service) return;

    await service.deleteOne();

    return res.status(200).json({
      success: true,
      message: 'Service deleted successfully',
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Error deleting service',
    });
  }
};

module.exports = {
  getServices,
  getMyServices,
  getServiceById,
  createService,
  updateService,
  deleteService,
};
