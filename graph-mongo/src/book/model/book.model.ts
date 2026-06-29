/* eslint-disable prettier/prettier */
import {Prop, Schema, SchemaFactory} from '@nestjs/mongoose';
import {Document} from 'mongoose';
import { Field, ID, ObjectType } from '@nestjs/graphql';

//this is the schema for the book collection in mongoDB, we are using the @Schema decorator to define the schema for the book collection, we are also using the @Prop decorator to define the properties of the book collection, we are also using the @ObjectType decorator to define the GraphQL type for the book collection, we are also using the @Field decorator to define the fields for the GraphQL type for the book collection, we are also using the ID scalar type for the id field in the GraphQL type for the book collection.

@Schema()
//this is the schema for the book collection in mongoDB, we are using the @Schema decorator to define the schema for the book collection, we are also using the @Prop decorator to define the properties of the book collection, we are also using the @ObjectType decorator to define the GraphQL type for the book collection, we are also using the @Field decorator to define the fields for the GraphQL type for the book collection, we are also using the ID scalar type for the id field in the GraphQL type for the book collection.

@ObjectType()
//this tells that the class being created below need to be treated as a GraphQL type, this will allow us to use the class as a type in our GraphQL schema, and we can also use the class to define the shape of the data that will be returned to the client when they query for books.

export class Book extends Document {
  @Field(() => ID)
  //this is the id field for the book collection, we are using the @Field decorator to define the field for the GraphQL type for the book collection, we are also using the ID scalar type for the id field in the GraphQL type for the book collection, this will allow us to use the id field as a unique identifier for each book in the collection, and it will also allow us to use the id field as a reference to other collections in mongoDB if needed.
  declare readonly _id: string;

  @Prop({ required: true })
@Field()
  title: string;

  @Prop()
  @Field({nullable: true})
  description?: string;

  @Prop({ required: true })
  @Field()
  author: string;


}

export const BookSchema = SchemaFactory.createForClass(Book);