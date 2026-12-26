import { Router } from 'express';
import flightRoutes from './routes/flightRoutes.mjs';
import airportRoutes from './routes/aiportRoutes.mjs';
import disruptionRoutes from './routes/disruptionRoutes.mjs';

const router = Router();

router.use(flightRoutes);
router.use(airportRoutes);
router.use(disruptionRoutes);

export default router