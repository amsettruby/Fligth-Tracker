import express from "express";
import router from "./routers.mjs";
import checkApiKey from "./middlewares/apiKeyValidator.mjs";
import { log, Colors } from "./config/logger.mjs";
import dotenv from 'dotenv';
import db from "./config/db.mjs";

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

app.use(checkApiKey);
app.use(router);

app.listen(port, () => {
  log.custom("API", Colors.Green, "Running...");
});
