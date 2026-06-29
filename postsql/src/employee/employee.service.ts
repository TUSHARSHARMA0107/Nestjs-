/* eslint-disable prettier/prettier */
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Employee } from './employee.entity';
import { Repository } from 'typeorm';

@Injectable()
export class EmployeeService {
      constructor(
            @InjectRepository(Employee)
            private employeeRepository:Repository<Employee>
      ){}

      async create(employeeData:Partial<Employee>):Promise<Employee>{
            const employee = this.employeeRepository.create(employeeData);
            return this.employeeRepository.save(employee);
      }

      // get all employee      
      async findAll():Promise<Employee[]>{
            return this.employeeRepository.find();
      }

      //  get employee by id :
      async findOne(id:number):Promise<Employee>{
            const employee = await this.employeeRepository.findOneBy( { id });
            if(!employee){
                  throw new NotFoundException(`Employee with ${id} not found`);
            }
            return employee;
      }

      //update
      async update(id:number,updateData:Partial<Employee>):Promise<Employee>{
            const employee = await this.employeeRepository.findOneBy({id});
             if(!employee){
                  throw new NotFoundException(`Employee with ${id} not found`);
            }

            const updated= Object.assign(employee,updateData);
            return this.employeeRepository.save(updated);
      }



      ///delete
      async delete(id: number):Promise<{message:string}>{
            const result = await this.employeeRepository.delete(id);
            if(result.affected ===0){
                  throw new NotFoundException(`Employee with ${id} not found `);

      }
      return { message:`Employee with ID ${id} has been deleted successsfully  `}

}


///searching using parameter 
async search(filters:{name?:string;deparment?:string}):Promise<Employee[]>{
      const  query = this.employeeRepository.createQueryBuilder('employee');
      if(filters.name){
            query.andWhere('employee. name ILIKE:name',{name:'%{filter.name'})

            //ILIKE helps in the search becoming non case senstive and responsive like tushar working for TUSHAR Tushar tushar all these would be answered properly and considered for the search


            // name:'%{filter.name' is used like to provide search result for the text to be placed anywhere like it being placed to any location in the name field like tushar working for TUSHAR Tushar tushar all these would be answered properly and considered for the search like if we use name:'{filter.name' then it would only search for the name that starts with the text provided in the filter and if we use name:'%{filter.name' then it would search for the name that ends with the text provided in the filter and if we use name:'%{filter.name%' then it would search for the name that contains the text provided in the filter 
            //mainy it would search nd return name like when it is everywwhere in the array like start middle end but without it i will only eturn if name is iin front or start
      }
      if(filters.deparment){
            query.andWhere('employee.department:dept',{dept:filters.deparment})
      }

      return query.getMany();
}

}