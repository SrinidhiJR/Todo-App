import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import {
    ThrottlerModule,
    ThrottlerGuard,
} from '@nestjs/throttler';

import { readFileSync } from 'fs';
import { resolve } from 'path';

import { Task } from './tasks/task.entity';
import { TasksModule } from './tasks/tasks.module';

@Module({
    imports: [
        // Environment configuration
        ConfigModule.forRoot({
            isGlobal: true,
        }),

        // Database configuration
        TypeOrmModule.forRootAsync({
            inject: [ConfigService],

            useFactory: (config: ConfigService) => ({
                type: 'mysql' as const,

                host: config.get<string>('DB_HOST'),
                port: Number(config.get<string>('DB_PORT')),

                username: config.get<string>('DB_USERNAME'),
                password: config.get<string>('DB_PASSWORD'),
                database: config.get<string>('DB_DATABASE'),

                entities: [Task],

                synchronize: config.get<string>('DB_SYNCHRONIZE') === 'true',

                ssl: {
                    ca: readFileSync(
                        resolve(process.cwd(), 'certs/ca.pem')
                    ),
                    rejectUnauthorized: true,
                },
            }),
        }),

        // API rate limiting configuration
        ThrottlerModule.forRoot([
            {
                ttl: 60000,
                limit: 100,
            },
        ]),

        // Tasks module
        TasksModule,
    ],

    // Apply rate limiting globally
    providers: [
        {
            provide: APP_GUARD,
            useClass: ThrottlerGuard,
        },
    ],
})
export class AppModule {}
