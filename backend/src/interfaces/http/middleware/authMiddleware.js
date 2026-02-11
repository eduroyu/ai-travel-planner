const authMiddleware = authService => async (req, res, next) => {
  try {
    const token = authService.normalizeToken(req.headers.authorization);
    if (!token) {
      const error = new Error('No autenticado.');
      error.statusCode = 401;
      throw error;
    }

    const user = await authService.getUserBySessionToken(token);
    req.auth = { token, user };
    return next();
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      error: error.message || 'Error interno del servidor.'
    });
  }
};

module.exports = { authMiddleware };
