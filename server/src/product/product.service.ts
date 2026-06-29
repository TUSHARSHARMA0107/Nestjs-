/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';

@Injectable()
//injectable defines that this class can be injected as a dependency in other classes
export class ProductService {
// private used to define that the product created will only be used inside this specific class only
private products = [
      {id:1,name:"Mobile",Price:20000},
      {id:2,name:"Laptop",Price:20000},
      {id:3,name:"Tablet",Price:20000},
];
//getAllProductst is a method that will return the products array when called
getAllProducts(){
      //this help usto know that product is created inside this class and not using this will give typescript error as without this code will not know which product to access as there can be multiple products in different classes
return this.products;
}



//gettingthe product by id 
getProductById(id:number){
      //find method is used to find the product with the specific id and return it
return this.products.find((product)=>product.id===id);
}
}