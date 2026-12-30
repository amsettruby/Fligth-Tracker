import { createConnection } from "mysql2/promise";
import { log } from "./logger.mjs";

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
