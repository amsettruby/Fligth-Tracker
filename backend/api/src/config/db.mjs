import { log } from "./logger.mjs";
import { createConnection } from "mysql2/promise";

const dbConnect = async () => {
  try {
    const db = await createConnection({
      host: "localhost",
      user: "root",
      database: "frapi",
    });

    log.database("Connected...");
    return db;
  } catch (error) {
    log.error(error.message);
  }
};

export default dbConnect;
