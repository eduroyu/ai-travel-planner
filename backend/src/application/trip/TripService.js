const { ensureValidTripCreation } = require('../../domain/trip/services/tripValidation');

class TripService {
  constructor({ tripRepository }) {
    this.tripRepository = tripRepository;
  }

  async listTripsByUserId(userId) {
    const trips = await this.tripRepository.listByUserId(userId);
    return trips.map(trip => trip.toDTO());
  }

  async createTrip(userId, payload) {
    const {
      cleanDestination,
      cleanSummary,
      parsedStartDate,
      parsedEndDate,
      cleanStatus
    } = ensureValidTripCreation(payload || {});

    const trip = await this.tripRepository.create({
      userId,
      destination: cleanDestination,
      summary: cleanSummary,
      startDate: parsedStartDate,
      endDate: parsedEndDate,
      status: cleanStatus
    });

    return trip.toDTO();
  }
}

module.exports = { TripService };
