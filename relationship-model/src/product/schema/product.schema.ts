/* eslint-disable prettier/prettier */
import { Prop,Schema,SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";
import { Tag } from "./tag.schema";

@Schema()
export class Product exports Document{
      @Prop()
      title:string;

      @Prop({type:[Tag]})
      //[tag] being used as it defines as string and will be having multiple values that will be making this a one - many realtionship
      tags:Tag[];
}

export const ProductSchema= SchemaFactory.createForClass(Product);
