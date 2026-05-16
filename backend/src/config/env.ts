import { config } from "dotenv";
import { z } from "zod";

config();

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().default(8080),
  JWT_SECRET: z.string().min(8).default("change-me"),
  MQTT_BROKER_URL: z.string().default("mqtt://localhost:1883"),
  MQTT_CLIENT_ID: z.string().default("actc-backend"),
  DATABASE_ADAPTER: z.enum(["inmemory", "mongodb"]).default("inmemory"),
  ENABLE_MOCK_STREAM: z
    .string()
    .default("true")
    .transform((value) => value === "true"),
  SITE_ID: z.string().default("actc-hq")
});

export const env = envSchema.parse(process.env);

