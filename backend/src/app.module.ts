import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { readFileSync } from 'fs';
import { resolve } from 'path';

import { Task } from './tasks/task.entity';
import { TasksModule } from './tasks/tasks.module';

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
        }),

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

                synchronize: true,

                ssl: {
                    ca: readFileSync(
                        resolve(process.cwd(), 'certs/ca.pem')
                    ),
                    rejectUnauthorized: true,
                },
            }),
        }),

        TasksModule,
    ],
})
export class AppModule {}