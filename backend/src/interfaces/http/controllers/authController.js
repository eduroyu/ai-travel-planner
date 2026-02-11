const authController = authService => ({
  register(req, res) {
    try {
      const result = authService.register(req.body || {});
      return res.status(201).json(result);
    } catch (error) {
      return res.status(error.statusCode || 500).json({
        error: error.message || 'Error interno del servidor.'
      });
    }
  },

  login(req, res) {
    try {
      const result = authService.login(req.body || {});
      return res.json(result);
    } catch (error) {
      return res.status(error.statusCode || 500).json({
        error: error.message || 'Error interno del servidor.'
      });
    }
  },

  me(req, res) {
    return res.json({ user: req.auth.user });
  },

  logout(req, res) {
    authService.logout(req.auth.token);
    return res.status(204).send();
  },

  health(req, res) {
    return res.json({ message: authService.getHealthMessage() });
  }
});

module.exports = { authController };
