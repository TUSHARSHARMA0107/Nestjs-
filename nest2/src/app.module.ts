/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { StudentModule } from './student/student.module';

@Module({
  imports: [
    // configmodule used to tell the server to read from the .env file and make those variables available in process.env
    // mongooseodule used to connect to the MongoDB database using the connection string provided in the .env file
    // MONGO_URI! used to tell that the MONGO_URI variable will always be defined and will never be undefined or null
    ConfigModule.forRoot(),
    MongooseModule.forRoot(process.env.MONGO_URI!),
    StudentModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
