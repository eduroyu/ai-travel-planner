const { Trip } = require('../../domain/trip/entities/Trip');

const toDomainTrip = tripRecord => {
  if (!tripRecord) return null;

  return new Trip({
    id: tripRecord.id,
    userId: tripRecord.userId,
    destination: tripRecord.destination,
    summary: tripRecord.summary,
    startDate: tripRecord.startDate.toISOString().slice(0, 10),
    endDate: tripRecord.endDate.toISOString().slice(0, 10),
    status: tripRecord.status,
    createdAt: tripRecord.createdAt.toISOString()
  });
};

class PrismaTripRepository {
  constructor(prisma) {
    this.prisma = prisma;
  }

  async listByUserId(userId) {
    const trips = await this.prisma.trip.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' }
    });

    return trips.map(toDomainTrip);
  }

  async create({ userId, destination, summary, startDate, endDate, status }) {
    const trip = await this.prisma.trip.create({
      data: {
        userId,
        destination,
        summary,
        startDate,
        endDate,
        status
      }
    });

    return toDomainTrip(trip);
  }
}

module.exports = { PrismaTripRepository };
