import express from "express";
import router from "./routers.mjs";
import checkApiKey from "./middlewares/apiKeyValidator.mjs";
import { log, Colors } from "./config/logger.mjs";
import dotenv from 'dotenv';
import connectDb from "./config/db.mjs";

const app = express();
const port = process.env.PORT || 3000;

dotenv.config();
await connectDb();

app.use(checkApiKey);
app.use(router);

app.listen(port, () => {
  log.custom("API", Colors.Green, "Running...");
});
