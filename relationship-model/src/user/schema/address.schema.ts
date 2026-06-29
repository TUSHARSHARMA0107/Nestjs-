/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable prettier/prettier */
import {Prop,Schema} from "@nestjs/mongoose";

@Schema()
export class Address{
      @Prop()
      street!: string;

      @Prop()
      city!: string;
      
}