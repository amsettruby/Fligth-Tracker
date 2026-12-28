import express from "express";
import router from "./main.mjs";
import checkApiKey from "./middlewares/apiKeyValidator.mjs";
import { Colors, ConsoleConfig, ConsoleLogger } from "@fluxbot/better-console";
import db from "./config/db.mjs";

const config = new ConsoleConfig();
const log = new ConsoleLogger(config);

const app = express();
const port = process.env.PORT || 3000;

app.use(checkApiKey)
app.use(router);

app.listen(port, () => {
  log.custom("API", Colors.Green, "Running...");
});
