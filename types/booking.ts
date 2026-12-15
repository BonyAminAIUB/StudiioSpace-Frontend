export type BookingStatus =
  | "Pending"
  | "Confirmed"
  | "Completed"
  | "Cancelled";

/**
 * A reservation document as returned by `GET /api/my-bookings/:email`.
 * Field names mirror what `POST /api/bookings` stores so the invoice PDF
 * can show exactly what was requested.
 */
export interface BookingRecord {
  _id: string;
  studioId: string;
  studioTitle: string;
  studioImage: string;
  studioLocation: string;
  userEmail: string;
  userName: string;
  date: string;
  startTime: string;
  endTime: string;
  hours: number;
  crewSize: string;
  hourlyRate: number;
  securityDeposit: number;
  totalAmount: number;
  notes?: string;
  status: BookingStatus;
  createdAt?: string;
  cancelledAt?: string;
}
