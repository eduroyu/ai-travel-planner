const express = require('express');
const { authMiddleware } = require('../middleware/authMiddleware');

const buildTripRoutes = ({ controller, authService }) => {
  const router = express.Router();
  const requireAuth = authMiddleware(authService);

  router.get('/', requireAuth, controller.list);
  router.post('/', requireAuth, controller.create);

  return router;
};

module.exports = { buildTripRoutes };
