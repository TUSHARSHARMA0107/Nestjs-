/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Product } from './schema/product.schema';
import { Model } from 'mongoose';
import { title } from 'process';

@Injectable()
export class ProductService {
      constructor(@InjectModel(Product.name )private productModel:Model<Product>){}

      async createProduct():Promise<Product>{
            const product = new this.productModel({
                  title:'Gaming Laptop',
                  tags:[
                        {name:'electronic'},
                        {name:'gaming'},
                        {name:'laptop'}
                  ]
            })
            return product.save();
      }

      async getAllProduct():Promise<Product[]>{
            return this.productModel.find()
      }
}
