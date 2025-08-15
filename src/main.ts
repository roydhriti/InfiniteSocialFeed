import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import 'reflect-metadata';

async function bootstrap() {
    const app = await NestFactory.create(AppModule);

    app.useGlobalPipes(new ValidationPipe());

    const config = new DocumentBuilder()
        .setTitle('Infinite Social Feed API')
        .setDescription('Instagram-style infinite scrolling feed API')
        .setVersion('1.0')
        .addTag('Feed')
        .build();

    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api-docs', app, document);

    const PORT = process.env.PORT || 3000;
    await app.listen(PORT);

    console.log(`Server running at http://localhost:${PORT}`);
    console.log(`Swagger docs at http://localhost:${PORT}/api-docs`);
}
bootstrap();


// import { NestFactory } from '@nestjs/core';
// import { AppModule } from './app.module';
// import { ValidationPipe } from '@nestjs/common';
// import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
// import 'reflect-metadata';

// async function bootstrap() {
//     const app = await NestFactory.create(AppModule);

//     app.useGlobalPipes(new ValidationPipe());

//     const config = new DocumentBuilder()
//         .setTitle('Doctor Appointment API')
//         .setDescription('API documentation for doctor and patient management')
//         .setVersion('1.0')
//         .addTag('Create appointments') // or 'appointments', etc.
//         .build();

//     const document = SwaggerModule.createDocument(app, config);
//     SwaggerModule.setup('api-docs', app, document); // Access at /api-docs

//     const PORT = process.env.PORT || 3000;
//     await app.listen(PORT);
//     console.log(`Server is running at http://localhost:${PORT}`);
//     console.log(`Swagger docs available at http://localhost:${PORT}/api-docs`);
// }
// bootstrap();
