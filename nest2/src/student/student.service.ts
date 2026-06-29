/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Student, StudentDocument } from './student.schema';
import { Model } from 'mongoose';

@Injectable()
export class StudentService {
      constructor(
            @InjectModel(Student.name)private studentModel:Model <StudentDocument>){}
            // using Student.name means we are injencting student schema 
            
      async createStudent(data:Partial<Student>):Promise <Student>{
      // data:Partial<Student> used to make it like as we know and made that all data fields are not required so we use partial to tell that the all fields 
      const newStudent = new this.studentModel(data);
      // the .save() does is that it saves the data to mongoose database 

      return newStudent.save();

      }


      async getAllStudent(): Promise<Student[]>{
            return this.studentModel.find().exec();
      }


      async getStudentById(id:string) :Promise<Student | null>{
            return this.studentModel.findById(id).exec();
            // When using the @nestjs/mongoose package, .exec() is used to execute a query and return a fully-fledged native Promise
      }

      async updateStudent(id:string,data:Partial<Student>):Promise<Student| null>{
            
            /// this the proper statement that can be used for put 
            const updated = await this.studentModel.findByIdAndUpdate(id,{
                  name:data.name ?? null,
                  age: data.age ?? null,
                  email : data.email ?? null,
            },{overwrite:true,new:true});
            return updated;
      }


      //patch 
      async patchStudent(id : string , data :Partial<Student>):Promise<Student | null>{
                return this.studentModel.findByIdAndUpdate(id,data,{new: true}).exec()

      }


      ///delete
      async deleteStudent(id: string): Promise<Student | null>{
            return this.studentModel.findByIdAndDelete(id).exec();
      }
}
