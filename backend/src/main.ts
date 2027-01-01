import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
    const app = await NestFactory.create(AppModule);

    app.enableCors({
        origin: [
            'http://localhost:5173',
            'http://192.168.18.119:5173',
            'https://taskflow-red-zeta.vercel.app'
        ],

        methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',

        credentials: true,

        allowedHeaders: ['Content-Type', 'Authorization'],
    });

    const port = process.env.PORT || 3000;

    await app.listen(port, '0.0.0.0');

    console.log(`TaskFlow backend is running on port ${port}`);
}

bootstrap();