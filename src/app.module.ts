import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { FeedModule } from './app/module/feed.module';
import { PostModule } from './app/module/post.module';


@Module({
    imports: [
        ConfigModule.forRoot({ isGlobal: true }),
        MongooseModule.forRootAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (config: ConfigService) => ({
                uri: config.get<string>('MONGO_URI'),
                dbName: config.get<string>('MONGO_DB_NAME'),
            }),
        }),
        FeedModule,
        PostModule,
    ],
})
export class AppModule { }

// @Module({
//     imports: [
//         ConfigModule.forRoot({ isGlobal: true }),
//         TypeOrmModule.forRoot({
//             type: 'mysql',
//             host: process.env.DB_HOST,
//             port: parseInt(process.env.DB_PORT || '3306'),
//             username: process.env.DB_USERNAME,
//             password: process.env.DB_PASSWORD,
//             database: process.env.DB_DATABASE,
//             autoLoadEntities: true,
//             synchronize: true,
//         }),
//         PatientModule,
//         DoctorModule,
//         AppointmentModule,
//     ],
// })
// export class AppModule { }
