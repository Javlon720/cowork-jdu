// Auth middleware temporarily disabled:
// All requests are treated as authenticated and admin.

const authenticateToken = (req, res, next) => {
  // Demo user injected so existing code that relies on req.user continues to work
  req.user = { id: 0, username: 'demo', role: 'admin' };
  next();
};

const requireAdmin = (req, res, next) => {
  // Since auth is disabled, allow all users to access admin routes
  next();
};

module.exports = { authenticateToken, requireAdmin };
