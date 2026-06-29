/* eslint-disable prettier/prettier */
import { Prop,Schema,SchemaFactory } from "@nestjs/mongoose";
import { Document ,Schema as  MongooseSchemas} from "mongoose";
import { Profile } from "./profile.schema";

@Schema()
export class Employee extends Documents{
      @Prop()
      name:string;

      @Prop({type:MongooseSchemas.Types.ObjectId,ref:'Profile'})
      profile :Profile;

}

export const EmployeeSchema = SchemaFactory.createForClass(Employee);