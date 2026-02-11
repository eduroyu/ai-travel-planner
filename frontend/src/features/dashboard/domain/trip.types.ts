export type TripStatus = 'draft' | 'confirmed';

export type Trip = {
  id: string;
  destination: string;
  startDate: string;
  endDate: string;
  summary: string;
  status: TripStatus;
  createdAt: string;
};

export type CreateTripInput = {
  destination: string;
  summary: string;
  startDate: string;
  endDate: string;
  status: TripStatus;
};
