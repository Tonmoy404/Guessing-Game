import { TypeOrmModuleOptions } from "@nestjs/typeorm";
import { User } from "./entities/user.entity";
import { baseDbConfig } from "@guessing-game/config";

export const dbProvider: TypeOrmModuleOptions = {
    ...baseDbConfig,
    entities: [User],
};
