import { config } from "dotenv";
import { z } from "zod";
import path, { dirname } from "path";

config({ path: path.resolve(__dirname, "../../../deployments/.env") });

const envSchema = z.object({
    NODE_ENV: z
        .enum(["development", "production", "test"])
        .default("development"),
    AUTH_PORT: z.coerce.number().default(3001),
    USER_PORT: z.coerce.number().default(3002),
    GAME_PORT: z.coerce.number().default(3003),
    REALTIME_PORT: z.coerce.number().default(3004),

    DB_URL: z.string().url(),
    // KAFKA_BROKER: z.string().default("localhost:9092"),
    JWT_SECRET: z.string().min(10, "JWT_SECRET must be 10 characters long"),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
    console.error("❌ Invalid or missing environment variables:- ");
    console.error(parsedEnv.error.format());
    process.exit(1);
}

export const ENV = parsedEnv.data;

export const baseDbConfig = {
    type: "postgres" as const,
    url: ENV.DB_URL,
    synchronize: false,
    logging: true,
};
