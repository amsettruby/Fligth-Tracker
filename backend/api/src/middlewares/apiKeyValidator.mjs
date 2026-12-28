import { timingSafeEqual } from "node:crypto";
import { Buffer } from "node:buffer";
import db from "../config/db.mjs";
import { log } from "node:console";

async function checkApiKey(req, res, next) {
  const apikey = req.headers["fr-api-key"];

  if (!apikey) {
    res.status(401).json({ message: "You must provide an API KEY" });
    return;
  }

  const [query] = await db.execute(`SELECT * FROM apikeys where apikey = ?`, [
    apikey,
  ]);

  if (
    query.length === 0 ||
    !timingSafeEqual(
      Buffer.from(query[0].apikey, "utf-8"),
      Buffer.from(apikey, "utf-8"),
    )
  ) {
    res.status(401).json({ message: "Invalid API KEY" });
  }

  next();
}

export default checkApiKey;
