import { createClient } from "redis";
import dotenv from "dotenv";
import { Colors, log } from "../../../api/src/config/logger.mjs";

dotenv.config();

export const redisClient = createClient({ url: process.env.REDIS_URL });

redisClient.on("connect", () => {
  log.custom("Redis", Colors.Yellow, "Conneted...");
});

redisClient.on("ready", () => {
  log.custom("Redis", Colors.Yellow, "Ready...");
});

redisClient.on("error", (error) => {
  log.custom("Redis", Colors.Red, "Error : ", error);
});

redisClient.on("end", () => {
  log.custom("Redis", Colors.Yellow, "Connection closed...");
});

export async function connectRedisClient() {
    if(!redisClient.isOpen) {
        await redisClient.connect()
    }

    log.custom('Redis', Colors.Yellow, await redisClient.ping())
}

export async function closeRedisConnection() {
    if(redisClient.isOpen) {
        await redisClient.quit()
        log.custom('Redis', Colors.Red, 'Connection closed...')
    }
}