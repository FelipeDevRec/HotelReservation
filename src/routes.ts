import { Router } from "express";
import { ReservationService } from "./services/ReservationService";

const router = Router();
const reservationService = new ReservationService();

router.post("/reservations", async (req, res) => {
  const reservation = await reservationService.createReservation(req.body);
  res.json(reservation);
});

router.get("/reservations", async (_, res) => {
  const reservations = await reservationService.getAllReservations();
  res.json(reservations);
});

router.get("/reservations/:id", async (req, res) => {
  const reservation = await reservationService.getReservationById(
    req.params.id
  );
  res.json(reservation);
});

router.put("/reservations/:id", async (req, res) => {
  const updatedReservation = await reservationService.updateReservation(
    req.params.id,
    req.body
  );
  res.json(updatedReservation);
});

router.delete("/reservations/:id", async (req, res) => {
  await reservationService.deleteReservation(req.params.id);
  res.json({ message: "Reserva deletada" });
});

export default router;
