import { Countries } from "flightradarapi";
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
        trail: flightDetails?.trail,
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

async function fetchAirportFlights(code) {
  try {
    const airport = await frApi.getAirportDetails(code);

    const {
      airport: {
        pluginData: { schedule },
      },
    } = airport;

    let arrivalsData = [];
    let departuresData = [];

    for (let i = 0; i < schedule.arrivals.data.length; i++) {
      const parsedDataDetails = {
        flight: {
          identification: schedule.arrivals.data[i].flight.identification.id,
          row: schedule.arrivals.data[i].flight.identification.row,
          number:
            schedule.arrivals.data[i].flight.identification.number.default,
          callsign: schedule.arrivals.data[i].flight.callsign,
          status: {
            live: schedule.arrivals.data[i].flight.status.live,
            text: schedule.arrivals.data[i].flight.status.text,
            type: schedule.arrivals.data[i].flight.status.generic.status.type,
            diverted:
              schedule.arrivals.data[i].flight.status.generic.status.diverted,
            eventTime: {
              utc: schedule.arrivals.data[i].flight.status.generic.eventTime
                .utc,
              local:
                schedule.arrivals.data[i].flight.status.generic.eventTime.local,
            },
          },
          aircraft: {
            model: {
              code:
                schedule.arrivals.data[i].flight.aircraft?.model?.code ??
                "Unknown",
              text:
                schedule.arrivals.data[i].flight.aircraft?.model?.text ??
                "Unknown",
            },
            registration:
              schedule.arrivals.data[i].flight.aircraft?.registration ??
              "Unknown",
            airline: {
              name: schedule.arrivals.data[i].flight.airline?.name ?? "N/A",
              code: {
                iata:
                  schedule.arrivals.data[i].flight.airline?.code?.iata ?? "N/A",
                icao:
                  schedule.arrivals.data[i].flight.airline?.code?.icao ?? "N/A",
              },
            },
            origin: {
              code: {
                iata:
                  schedule.arrivals.data[i].flight.airport.origin?.code?.iata ??
                  "N/A",
                icao:
                  schedule.arrivals.data[i].flight.airport.origin?.code?.icao ??
                  "N/A",
              },
              name:
                schedule.arrivals.data[i].flight.airport.origin?.name ?? "N/A",
            },
          },
        },
      };
      arrivalsData.push(parsedDataDetails);
    }

    for (let i = 0; i < schedule.departures.data.length; i++) {
      const parsedDataDetails = {
        flight: {
          identification: schedule.departures.data[i].flight.identification.id,
          row: schedule.departures.data[i].flight.identification.row,
          number:
            schedule.departures.data[i].flight.identification.number.default,
          callsign: schedule.departures.data[i].flight.callsign,
          status: {
            live: schedule.departures.data[i].flight.status.live,
            text: schedule.departures.data[i].flight.status.text,
            type: schedule.departures.data[i].flight.status.generic.status.type,
            diverted:
              schedule.departures.data[i].flight.status.generic.status.diverted,
            eventTime: {
              utc: schedule.departures.data[i].flight.status.generic.eventTime
                .utc,
              local:
                schedule.departures.data[i].flight.status.generic.eventTime
                  .local,
            },
          },
          aircraft: {
            model: {
              code:
                schedule.departures.data[i].flight.aircraft?.model?.code ??
                "Unknown",
              text:
                schedule.departures.data[i].flight.aircraft?.model?.text ??
                "Unknown",
            },
            registration:
              schedule.departures.data[i].flight.aircraft?.registration ??
              "Unknown",
            airline: {
              name: schedule.departures.data[i].flight.airline?.name ?? "N/A",
              code: {
                iata:
                  schedule.departures.data[i].flight.airline?.code?.iata ??
                  "N/A",
                icao:
                  schedule.departures.data[i].flight.airline?.code?.icao ??
                  "N/A",
              },
            },
            origin: {
              code: {
                iata:
                  schedule.departures.data[i].flight.airport.origin?.code
                    ?.iata ?? "N/A",
                icao:
                  schedule.departures.data[i].flight.airport.origin?.code
                    ?.icao ?? "N/A",
              },
              name:
                schedule.departures.data[i].flight.airport.origin?.name ??
                "N/A",
            },
          },
        },
      };
      departuresData.push(parsedDataDetails);
    }

    const flights = {
      arrivals: {
        item: schedule.arrivals?.item,
        page: schedule.arrivals?.page,
        timestamp: schedule.arrivals.timestamp,
        data: arrivalsData,
      },
      departures: {
        item: schedule.departures?.item,
        page: schedule.departures?.page,
        timestamp: schedule.departures.timestamp,
        data: departuresData,
      },
    };

    return flights;
  } catch (e) {
    return e.message;
  }
}

async function fetchCountryAirports(country) {
  const formatedCountry = country
    .toString()
    .trim()
    .toUpperCase()
    .replaceAll(" ", "_");
  let countries = [];

  for (const [name, slug] of Object.entries(Countries)) {
    countries.push({ name: name, slug: slug });
  }
  const foundCountry = countries.find(
    (c) =>
      c.name === formatedCountry ||
      c.slug === formatedCountry.toLowerCase().replaceAll("_", "-"),
  );
  if (!foundCountry) return false;

  const airports = await frApi.getAirports(Countries[`${foundCountry.name}`]);
  return airports;
}

async function fetchDisruptions() {
  const data = await frApi.getAirportDisruptions()
  return data;
}

export {
  fetchFlights,
  fetchFlightDetails,
  fetchAirports,
  fetchAirportDetails,
  fetchAirportFlights,
  fetchCountryAirports,
  fetchDisruptions
};
