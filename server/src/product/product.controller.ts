
/* eslint-disable prettier/prettier */
import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ProductService } from './product.service';
import { AuthGuard } from 'src/guards/auth/auth.guard';

@Controller('product')
export class ProductController {
      //construtor used to import the service which in injectable
      //readonly used as to make this variable which is created is not editable inside controller 
      constructor(private readonly productService:ProductService){}

      @Get()
      @UseGuards(AuthGuard)
      getProducts(){
            return this.productService.getAllProducts()
      }


      //':id' used to describe like there woud be some id or input associated with the request
      @Get(':id')
      //@param method used to get the dynamic id which will be recieved inside the url 
      //id:string is used to tell that id will be recieved in the form of string as all information tranmitted by url comes in string 
      getProduct(@Param('id')id:string){
            //Number(id) will convert the string into the number 
            return this.productService.getProductById(Number(id))

      }


}
