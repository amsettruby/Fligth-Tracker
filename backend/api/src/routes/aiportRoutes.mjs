import { Router } from "express";
import {
  fetchAirports,
  fetchAirportDetails,
  fetchAirportFlights,
  fetchCountryAirports,
} from "../services/flightRadarServices.mjs";

const router = Router();

router.get("/api/airports", async (req, res) => {
  const airports = await fetchAirports();
  res
    .status(200)
    .set({
      "content-type": "application/json",
    })
    .json(airports);
});

router.get("/api/airports/country/:country", async (req, res) => {
  const { country } = req.params;
  const countryAirports = await fetchCountryAirports(country);

  if (!countryAirports) {
    res.status(400).json({ message: "Pays introuvable dans la base" });
    return;
  }
  res.status(200).json(countryAirports);
});

router.get("/api/airports/:code", async (req, res) => {
  const { code } = req.params;
  if (code.length > 4 || code.length < 3) {
    res
      .status(400)
      .set({
        "content-type": "application/json",
      })
      .json({
        message:
          "The code of the aiport cannot exceed 4 caracters and cannot be less than 3 caracters",
      });
    return;
  }
  const airportDetails = await fetchAirportDetails(code);
  res.json(airportDetails);
});

router.get("/api/airports/:code/flights", async (req, res) => {
  const { code } = req.params;

  if (code.length > 4 || code.length < 3) {
    res
      .status(400)
      .set({
        "content-type": "application/json",
      })
      .json({
        message:
          "The code of the aiport cannot exceed 4 caracters and cannot be less than 3 caracters",
      });
    return;
  }

  const data = await fetchAirportFlights(code);
  if (typeof data == "object") {
    res
      .status(200)
      .set({
        "content-type": "application/json",
      })
      .json(data);
  } else {
    res
      .status(400)
      .set({
        "content-type": "application/json",
      })
      .json({ message: "An error occured. Check the icao code" });
  }
});

export default router;
