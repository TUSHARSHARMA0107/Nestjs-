import {CreateBookInput} from "./create-book.input";
import {InputType, Field, PartialType,ID} from '@nestjs/graphql';
import { IsNotEmpty,IsString } from 'class-validator';


@InputType()
//this will tell that the class being created below need to be treated as a GraphQL input type, this will allow us to use the class as an input type in our GraphQL schema, and we can also use the class to define the shape of the data that will be sent by the client when they want to update a book.
export class UpdateBookInput extends PartialType(CreateBookInput) {
      //this will create a new class called UpdateBookInput that extends the CreateBookInput class, this will allow us to reuse the properties defined in the CreateBookInput class, and we can also add new properties to the UpdateBookInput class if needed, in this case we are adding the id property to the UpdateBookInput class, this will allow us to identify which book we want to update when the client sends a request to update a book.
  @Field(() => ID)
  @IsNotEmpty()
  id: string;
}