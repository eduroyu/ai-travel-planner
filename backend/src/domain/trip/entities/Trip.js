class Trip {
  constructor({ id, userId, destination, summary, startDate, endDate, status, createdAt }) {
    this.id = id;
    this.userId = userId;
    this.destination = destination;
    this.summary = summary;
    this.startDate = startDate;
    this.endDate = endDate;
    this.status = status;
    this.createdAt = createdAt;
  }

  toDTO() {
    return {
      id: this.id,
      destination: this.destination,
      summary: this.summary,
      startDate: this.startDate,
      endDate: this.endDate,
      status: this.status,
      createdAt: this.createdAt
    };
  }
}

module.exports = { Trip };
