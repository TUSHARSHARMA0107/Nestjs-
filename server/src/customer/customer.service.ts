/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { Customer } from './interfaces/customer.interface';
import { CreateCustomerDto } from './dto/create-customer.dto';

@Injectable()
export class CustomerService {
      // customer is a array which has its type as Customer and for noe it is a empty array
      private customer:Customer[]=[];

         ///here we are using the Customer[] as returning all customer in form of array 
      getAllCustomer():Customer[]{
            return this.customer;
      }


      //createCustomerDto(parameter) is a instance to check its type we use the CreateCustomerDto
      //Customer is type for the createCustomer
      //here we did not use the Customer[] as we are not returning the  array of customer but creating or entering a customer and the interface is required to make the check the data entered is correct and according to format required 
      addCustomer(createCustomerDto:CreateCustomerDto):Customer{
            const newCustomer:Customer ={
                  id:Date.now(),
                  ...createCustomerDto,
            };
            this.customer.push(newCustomer);
            return newCustomer;
      }

      // point
      // 1. the get all customer return all the customer so we defined the interface in Customer[]
      // 2. the addCustomer we did not use the Customer[] and used Customer as we at end return only the newCustomer then the array was of no use then the CUstomer is only for the interface to check



}
