import express from "express";
import { log, Colors } from "../../api/src/config/logger.mjs";
import { redisClient, connectRedisClient, closeRedisConnection } from './config/redisClient.mjs';
import dotenv from "dotenv";


dotenv.config();
const server = express();
const port = process.env.SERVER_PORT;

await connectRedisClient();

server.listen(port, () => {
  log.custom("SERVER", Colors.Green, "Running");
});

process.on('SIGINT', async () => {
    await closeRedisConnection();
})
