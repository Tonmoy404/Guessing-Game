import { DataSource } from "typeorm";
import { baseDbConfig } from "@guessing-game/config";
import { User } from "./entities/user.entity";

export const AppDataSource = new DataSource({
    ...baseDbConfig,
    entities: [User],
    migrations: ["src/migrations/*.ts"],
} as any);
