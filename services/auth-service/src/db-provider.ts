import { TypeOrmModuleOptions } from "@nestjs/typeorm";
import { User } from "@guessing-game/database";
import { baseDbConfig } from "@guessing-game/config";

export const dbProvider: TypeOrmModuleOptions = {
    ...baseDbConfig,
    entities: [User],
};
