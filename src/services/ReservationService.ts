import { ReservationRepository } from "../repositories/ReservationRepository";
import { IReservation } from "../models/Reservation";

// Serviço para aplicar regras de negócio
class ReservationService {
  private repository: ReservationRepository;

  constructor() {
    this.repository = new ReservationRepository();
  }

  async createReservation(reservation: IReservation): Promise<IReservation> {
    return await this.repository.create(reservation);
  }

  async getAllReservations(): Promise<IReservation[]> {
    return await this.repository.getAll();
  }

  async getReservationById(id: string): Promise<IReservation | null> {
    return await this.repository.getById(id);
  }

  async updateReservation(
    id: string,
    reservation: Partial<IReservation>
  ): Promise<IReservation | null> {
    return await this.repository.update(id, reservation);
  }

  async deleteReservation(id: string): Promise<IReservation | null> {
    return await this.repository.delete(id);
  }
}

export { ReservationService };
