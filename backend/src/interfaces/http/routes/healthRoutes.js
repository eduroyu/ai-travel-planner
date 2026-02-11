const express = require('express');

const buildHealthRoutes = controller => {
  const router = express.Router();
  router.get('/', controller.health);
  return router;
};

module.exports = { buildHealthRoutes };
