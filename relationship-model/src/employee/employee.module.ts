import { Module } from '@nestjs/common';
import { EmployeeService } from './employee.service';
import { EmployeeController } from './employee.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Employee, EmployeeSchema } from './schema/employee.schema';
import { Profile } from './schema/profile.schema';

@Module({
  import :[MongooseModule.forFeature([
    {name:Employee.name,schema:EmployeeSchema},
    {name:Profile.name, schema:EmployeeSchema}
  ])]
  providers: [EmployeeService],
  controllers: [EmployeeController]
})
export class EmployeeModule {}
