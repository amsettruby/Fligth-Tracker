import dotenv from 'dotenv';
import express from "express";
import router from "./routers.mjs";
import connectDb from "./config/db.mjs";
import { log, Colors } from "./config/logger.mjs";
import checkApiKey from "./middlewares/apiKeyValidator.mjs";

const app = express();
const port = process.env.PORT || 3000;

dotenv.config();
await connectDb();

app.use(checkApiKey);
app.use(router);

app.listen(port, () => {
  log.custom("API", Colors.Green, "Running...");
});
