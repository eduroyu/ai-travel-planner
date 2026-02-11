const tripController = tripService => ({
  async list(req, res) {
    try {
      const trips = await tripService.listTripsByUserId(req.auth.user.id);
      return res.json({ trips });
    } catch (error) {
      return res.status(error.statusCode || 500).json({
        error: error.message || 'Error interno del servidor.'
      });
    }
  },

  async create(req, res) {
    try {
      const trip = await tripService.createTrip(req.auth.user.id, req.body || {});
      return res.status(201).json({ trip });
    } catch (error) {
      return res.status(error.statusCode || 500).json({
        error: error.message || 'Error interno del servidor.'
      });
    }
  }
});

module.exports = { tripController };
