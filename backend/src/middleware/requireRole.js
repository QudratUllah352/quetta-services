const requireRole = (...roles) => {
  return (req, res, next) => {
    // Check if user is attached by the auth middleware
    if (!req.user) {
      return res.status(401).json({ message: 'Not authorized: Authentication required' });
    }

    // Check if user's role is included in allowed roles
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Forbidden: Access denied for role '${req.user.role}'`,
      });
    }

    next();
  };
};

module.exports = requireRole;
module.exports.requireRole = requireRole;
