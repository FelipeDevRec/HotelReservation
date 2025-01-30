import mongoose, { Schema, Document } from "mongoose";

// Definição do modelo de reserva
interface IReservation extends Document {
  userId: string;
  hotelId: string;
  roomNumber: number;
  checkInDate: Date;
  checkOutDate: Date;
}

const ReservationSchema = new Schema<IReservation>({
  userId: { type: String, required: true },
  hotelId: { type: String, required: true },
  roomNumber: { type: Number, required: true },
  checkInDate: { type: Date, required: true },
  checkOutDate: { type: Date, required: true },
});

const ReservationModel = mongoose.model<IReservation>(
  "Reservation",
  ReservationSchema
);

export { IReservation, ReservationModel };
