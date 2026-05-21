import { NestFactory } from "@nestjs/core";
import { ENV } from "@guessing-game/config";
import { AppModule } from "./app.module";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { cleanupOpenApiDoc, ZodValidationPipe } from "nestjs-zod";

async function bootstrap() {
    const app = await NestFactory.create(AppModule);

    app.useGlobalPipes(new ZodValidationPipe());

    const config = new DocumentBuilder()
        .setTitle("Guessing Game- Auth Api")
        .setDescription("Authentication Service Api Documentations")
        .setVersion("1.0")
        .build();

    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup("/api/docs", app, cleanupOpenApiDoc(document));

    await app.listen(ENV.AUTH_PORT);
    console.log(`🚀 Auth Service is running on port: ${ENV.AUTH_PORT}`);
    console.log(
        `🚀 Swagger Documentation is running on port: https://localhost:${ENV.AUTH_PORT}/api/docs`,
    );
}
bootstrap();
