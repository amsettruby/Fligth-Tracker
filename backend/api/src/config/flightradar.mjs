import { FlightRadar24API } from 'flightradarapi';

const frApi = new FlightRadar24API()

frApi.setFlightTrackerConfig(null, {
    vehicles: 1,
    faa: 1,
    gnd: 1,
    adsb: 1,
    air: 1,
    satellite: 1
});

export default frApi;