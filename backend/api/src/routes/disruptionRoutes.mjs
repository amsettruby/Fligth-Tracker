import { Router } from "express";
import { fetchDisruptions } from "../services/flightRadarServices.mjs";

const router = Router();

router.get("/api/disruptions", async (req, res) => {
  const disruptions = await fetchDisruptions();

  if (!disruptions.success) {
    res.status(404);
    return;
  }

  const returnedData = [];

  for (let i = 0; i < disruptions.data.rank.length; i++) {
    const data = {
      airport: {
        code: {
          iata: disruptions.data.rank[i].airport.code?.iata ?? "N/A",
          icao: disruptions.data.rank[i].airport.code?.icao ?? "N/A",
        },
        name: disruptions.data.rank[i].airport.name,
        arrivals: {
          live: {
            index: disruptions.data.rank[i].arrivals.live.index,
            averageDelayMin:
              disruptions.data.rank[i].arrivals.live.averageDelayMin,
          },
          today: {
            total: disruptions.data.rank[i].arrivals.today.total,
            delayed: disruptions.data.rank[i].arrivals.today.delayed,
            cancelled: disruptions.data.rank[i].arrivals.today.cancelled 
          }
        },
        departures: {
            live: {
            index: disruptions.data.rank[i].departures.live.index,
            averageDelayMin:
              disruptions.data.rank[i].departures.live.averageDelayMin,
          },
          today: {
            total: disruptions.data.rank[i].departures.today.total,
            delayed: disruptions.data.rank[i].departures.today.delayed,
            cancelled: disruptions.data.rank[i].departures.today.cancelled 
          }
        }
      },
    };

    returnedData.push(data);
  }
  res.json(returnedData);
});

router.get("/api/disruptions/:airportCode", async (req, res) => {});

export default router;