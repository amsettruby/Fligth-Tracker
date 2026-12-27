import express from "express";
import router from "./main.mjs";
import { Colors, ConsoleConfig, ConsoleLogger } from "@fluxbot/better-console";

const config = new ConsoleConfig();
const log = new ConsoleLogger(config);

const app = express();
const port = process.env.PORT || 3000;

app.use(router);

app.listen(port, () => {
  log.custom("API", Colors.Green, "Running...");
});
