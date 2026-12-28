import { createConnection } from "mysql2/promise";
import { ConsoleConfig, ConsoleLogger } from "@fluxbot/better-console";

const config = new ConsoleConfig();
const log = new ConsoleLogger(config);

let db;
try {
  db = await createConnection({
    host: "localhost",
    user: "root",
    database: "frapi",
  });

  log.database("Connected...");
} catch (e) {
  log.error(e.message);
}

export default db;
