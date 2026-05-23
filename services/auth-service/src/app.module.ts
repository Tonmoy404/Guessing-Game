import { Logger, Module, OnModuleInit } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { dbProvider } from "./db-provider";
import { DataSource } from "typeorm";

@Module({
    imports: [TypeOrmModule.forRoot(dbProvider)],
    controllers: [],
    providers: [],
})
export class AppModule implements OnModuleInit {
    private readonly logger = new Logger("Database");

    constructor(private readonly dataSource: DataSource) {}

    onModuleInit() {
        if (this.dataSource.isInitialized) {
            this.logger.log("🚀 Database connected successfully!");
        }
    }
}
