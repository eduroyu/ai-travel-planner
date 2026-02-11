const express = require('express');
const { authMiddleware } = require('../middleware/authMiddleware');

const buildAuthRoutes = ({ controller, authService }) => {
  const router = express.Router();
  const requireAuth = authMiddleware(authService);

  router.post('/register', controller.register);
  router.post('/login', controller.login);
  router.get('/me', requireAuth, controller.me);
  router.post('/logout', requireAuth, controller.logout);

  return router;
};

module.exports = { buildAuthRoutes };
