import "dotenv/config";
import { createClient } from "redis";
export const redis = createClient({
  url: process.env["REDIS_URL"] ?? "redis://127.0.0.1:6380",
  socket: {
    reconnectStrategy(retries) {
      return Math.min(retries * 100, 5000);
    },
  },
});

redis.on("error", (error) => {
  console.error("Redis connection error:", error);
});

redis.on("connect", () => {
  console.log("Connecting to Redis...");
});

redis.on("ready", () => {
  console.log("Redis client is ready");
});

redis.on("reconnecting", () => {
  console.log("Reconnecting to Redis...");
});

redis
  .connect()
  .then(() => console.log("Connected to Redis!"))
  .catch((err) => console.error("Redis Connection Error", err));
