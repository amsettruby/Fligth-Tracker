import frApi from "../config/flightradar.mjs";

async function fetchFlights() {
  const flights = await frApi.getFlights();
  return flights;
}

async function fetchFlightDetails(flight) {
  const search = await frApi.search(flight);
  if (search.live.length === 0) return false;

  const foundFlight = search.live[0];
  const flightDetails = await frApi.getFlightDetails(foundFlight);
  const details = {
    identification: {
      id: flightDetails.identification?.id,
      row: flightDetails.identification?.row,
      number: flightDetails.identification.number?.default ?? "N/A",
      callsign: flightDetails.identification?.callsign ?? "N/A",
    },
    status: {
      live: flightDetails.status?.live,
      text: flightDetails.status?.text,
    },
    aircraft: {
      model: {
        code: flightDetails.aircraft?.model?.code ?? "N/A",
        fullname: flightDetails.aircraft?.model?.text ?? "N/A",
      },
      registration: flightDetails.aircraft?.registration ?? "N/A",
    },
    airline: {
      name: flightDetails.airline?.name ?? "Unknown",
      code: {
        iata: flightDetails.airline?.code?.iata ?? "N/A",
        icao: flightDetails.airline?.code?.icao ?? "N/A",
      },
    },
    airport: {
      origin: {
        name: flightDetails.airport?.origin.name ?? "N/A",
        code: {
          iata: flightDetails.airport.origin?.code?.iata ?? "N/A",
          icao: flightDetails.airport.origin?.code?.icao ?? "N/A",
        },
      },
      destination: {
        name: flightDetails.airport.destination?.name ?? "N/A",
        code: {
          iata: flightDetails.airport.destination?.code?.iata ?? "N/A",
          icao: flightDetails.airport.destination?.code?.icao ?? "N/A",
        },
      },
      time: {
        scheduled: {
          departure: flightDetails.time?.schedule?.departure ?? "Unknown",
          arrival: flightDetails.time?.schedule?.arrival ?? "Unknown",
        },
        real: {
          departure: flightDetails.time?.real?.departure ?? "Unknown",
          arrival: flightDetails.time?.real?.arrival ?? "Unknown",
        },
        estimated: {
          departure: flightDetails.time?.estimated?.departure ?? "Unknown",
          arrival: flightDetails.time?.estimated?.arrival ?? "Unknown",
        },
      },
    },
  };
  return details;
}

async function fetchAirports() {
  const airports = await frApi.getAirports();
  return airports;
}

async function fetchAirportDetails(code) {
  try {
    const airport = await frApi.getAirportDetails(code);
    const {
      airport: { pluginData },
    } = airport;

    const airportDetails = {
      name: pluginData.details.name,
      code: {
        iata: pluginData.details.code.iata,
        icao: pluginData.details.code.icao,
      },
      position: {
        elevation: pluginData.details.position?.elevation,
        country: pluginData.details.position.country.name,
        city: pluginData.details.position.region.city,
      },
      weather: {
        metar: pluginData.weather?.metar,
        cached: pluginData.weather?.cached,
      },
      runways: pluginData.runways,
    };

    return airportDetails;
  } catch (e) {
    return e.message;
  }
}

export { fetchFlights, fetchFlightDetails, fetchAirports, fetchAirportDetails };
