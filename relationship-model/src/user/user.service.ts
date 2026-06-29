/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './schema/user.schema';
import { Model } from 'mongoose';

@Injectable()
export class UserService {

      constructor(@InjectModel(User.name)private userModel:Model<User>){}
      
      async createUser():Promise<User>{
            const user = new this.userModel({
                  name:'Tushar Sharma',
                  address:{
                        street:'123 street',
                        city:'Shimla'
                  }
            })
            return user.save();
      }

      async findAll():Promise<User[]>{
            return this.userModel.find();
      }
      
}
