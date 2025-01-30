import { IReservation, ReservationModel } from "../models/Reservation";

// Repositório para acessar o banco de dados
class ReservationRepository {
  async create(reservation: IReservation): Promise<IReservation> {
    return await ReservationModel.create(reservation);
  }

  async getAll(): Promise<IReservation[]> {
    return await ReservationModel.find();
  }

  async getById(id: string): Promise<IReservation | null> {
    return await ReservationModel.findById(id);
  }

  async update(
    id: string,
    reservation: Partial<IReservation>
  ): Promise<IReservation | null> {
    return await ReservationModel.findByIdAndUpdate(id, reservation, {
      new: true,
    });
  }

  async delete(id: string): Promise<IReservation | null> {
    return await ReservationModel.findByIdAndDelete(id);
  }
}

export { ReservationRepository };
