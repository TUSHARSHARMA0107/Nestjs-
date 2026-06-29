/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable prettier/prettier */
import { Prop,Schema,SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

export type StudentDocument = Student & Document;

@Schema({ timestamps: true })
// lets mongooes add two field ceatedat and updatedat default  everytime it is created  
export class Student {
  @Prop({ required: true })
  name!: string;
  ///this means not null (name!)

  @Prop({ required: true })
  age!: number;

  @Prop()
  email?: string;
}

export const StudentSchema = SchemaFactory.createForClass(Student);
 