/* eslint-disable prettier/prettier */
import { Body, Controller, Delete, Get, Param, Post, Put, Query, UseGuards } from '@nestjs/common';
import { EmployeeService } from './employee.service';
import { Employee } from './employee.entity';
import { SupabaseAuthGuard } from 'src/auth/supabase-auth/supabase-auth.guard';

@Controller('employee')
export class EmployeeController {
      constructor(private readonly employeeService:EmployeeService){}

      @Post()
      // @body is used to tell that there will be data from the api like the requet will be carrying some data with itself
      async createEmployee(@Body() body:Partial<Employee>):Promise<Employee>{
            return this.employeeService.create(body);
      }
      // post:http://localhost:3000/employees
      // body{
      //       "name":"tushar",
      //       "position":"backed",
      //       "department":"nestjs"
      // }

         @UseGuards(SupabaseAuthGuard)
      @Get()
      async findAll():Promise<Employee[]>{
            return this.employeeService.findAll();
      }       
      // GET:http://localhost:3000/employees


      @Get(':id')
        async findOne(@Param('id') id:number):Promise<Employee>{
            return this.employeeService.findOne(id);
        }

        @Put(':id')
        @UseGuards(SupabaseAuthGuard) 
        async updateEmployee(
            @Param('id') id:number, 
      @Body()body:Partial<Employee>
        ):Promise<Employee>{
            return this.employeeService.update(id, body);
      }



      //delete
      @Delete(':id')
      async deleteEmployee(@Param('id') id: number): Promise<{message: string}> {
            return this.employeeService.delete(id);
      }



      ///searching through search parameter
      @Get('search')
      async searchEmployee(@Query('name')name?:string,
       @Query('department')department?:string
      ):Promise<Employee[]>{
            return this.employeeService.search({name,deparment:department});

      }
      //get:http://localhost:3000/emplyees/search?name=Tushar&department=Eng

}