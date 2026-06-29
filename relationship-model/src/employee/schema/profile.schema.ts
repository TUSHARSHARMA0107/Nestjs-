/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable prettier/prettier */
import { Prop,Schema,SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

export type ProfileDocument = Profile & Document;

@Schema()
export class Profile {
      @Prop()
      age!: number;

      @Prop()
      qualification!: string;
}

export const ProfileSchema = SchemaFactory.createForClass(Profile);