import dotenv from "dotenv";
import express from "express";
import connectDb from "./config/db.mjs";
import { log, Colors } from "../../api/src/config/logger.mjs";
import { redisClient, connectRedisClient, closeRedisConnection } from './config/redisClient.mjs';


dotenv.config();
const server = express();
const port = process.env.SERVER_PORT;

await connectDb();
await connectRedisClient();

server.listen(port, () => {
  log.custom("Server", Colors.Green, "Running");
});

process.on('SIGINT', async () => {
    await closeRedisConnection();
})
