import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Employee } from './schema/employee.schema';
import { Model } from 'mongoose';
import { Profile } from './schema/profile.schema';

@Injectable()
export class EmployeeService {
      constructor(
            @InjectModel(Employee.name)private employeeModel:Model<Employee>
            @InjectModel(Profile.name)private profileModel:Model<Profile>    
      )

      async createEmployee():Promise<Employee>{
            const profile = await new this.profileModel({
                  age:22,
                  qualification:'Bachelors'
            }).save();

            const employee = await new this.employeeModel({
                  name:'Tushar',
                  profile:'profile._id'
            });
                    
              return employee.save();
      }
      async findAll():Promise<Employee[]>{
            return this.employeeModel.find().populate('Profile').exec();
            /// populate('Profile') helps like if we do not use then only the id will be returned wherer the profile will be stored and using this document info from Profile will also be returned 
      }
}
