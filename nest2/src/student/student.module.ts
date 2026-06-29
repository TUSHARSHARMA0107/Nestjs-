/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Student, StudentSchema,} from './student.schema';
import { StudentService } from './student.service';
import { StudentController } from './student.controller';

@Module({
      imports:[
            ///we are doing is that we will be register schema with mongoose module so at atlas our database is created   
            MongooseModule.forFeature([{name:Student.name,schema:StudentSchema}])
      ],
      providers: [StudentService],
      controllers: [StudentController]
})
export class StudentModule {}
