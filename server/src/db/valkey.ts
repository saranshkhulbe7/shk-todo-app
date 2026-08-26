import Redis from "ioredis";

const connectionString = process.env.VALKEY_URL;
if (!connectionString) {
  throw new Error("VALKEY_URL is required");
}
export const valkey = new Redis(connectionString, {
  lazyConnect: true,
});
