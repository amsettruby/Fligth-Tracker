import { Router } from "express";
import {
  fetchFlights,
  fetchFlightDetails,
} from "../services/flightRadarServices.mjs";

const router = Router();

router.get("/api/flights", async (req, res) => {
  const flights = await fetchFlights();
  res.json(flights);
});

router.get("/api/flights/:flight", async (req, res) => {
  const { flight } = req.params;
  const details = await fetchFlightDetails(flight);

  if (!details) {
    res.status(404).send("Flight not found");
    return;
  }

  res.set({ "content-type": "application/json" });
  res.status(200).json(details);
});

export default router;
