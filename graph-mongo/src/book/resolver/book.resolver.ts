/* eslint-disable prettier/prettier */











// nest g resolver book/resolver/book --flat : this command will generate a resolver for the book module in the src/book/resolver directory, and the --flat flag will create the resolver file without creating a new directory for it. The generated resolver will be named book.resolver.ts and will contain the basic structure for a graphQL resolver in nestjs.

//resolver does is that it works as a bridge between the graphQL schema and the data source, it defines how to fetch the data for a particular query or mutation, and it also defines the shape of the data that will be returned to the client. In this case, the BookResolver will define how to fetch the data for the book queries and mutations, and it will also define the shape of the data that will be returned to the client when they query for books.

//this could simple be explained as controller in rest api, it defines the endpoints and the logic to handle the requests, similarly resolver defines the queries and mutations and the logic to handle them in graphQL.
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { BookService } from '../book.service';
import { Book } from '../model/book.model';
import { CreateBookInput } from '../dto/create-book.input';

@Resolver(() => Book)
export class BookResolver {
      constructor(private bookService: BookService) {}

//       BookService is injected into the resolver using the constructor, this will allow us to use the methods defined in the BookService to fetch the data for the book queries and mutations, and it will also allow us to use the methods defined in the BookService to perform the operations for the book queries and mutations.


//the @Query will be imported from the @nestjs/graphql package, this will allow us to define a query for fetching the data for the book queries, we can use the @Query decorator to define a query for fetching the data for the book queries, and we can also use the @Query decorator to define a query for fetching the data for the book mutations, in this case we are defining a query for fetching all the books from the database, and we are also defining a query for fetching a single book by its id from the database.


  @Query(()=> [Book],{name:'getAllBooks'})
  
    async findAll(){
 return this.bookService.findAll();
    }



      @Query(()=> Book,{name:'getBook'})
///@Args('') is used by us to defined that a argument will be passed through  the query


    async findOne(@Args('id',{type:()=>String})id:String){
        return this.bookService.findOne();
    }



    @Mutation(()=>Book)
    async createBook(@Args('input')input:CreateBookInput){
      return this.bookService.create(input);
    }


    @Mutation(()=>Book)
    async updateBook(@Args('input')input:CreateBookInput){
      return this.bookService.update(input);
    }

    @Mutation(()=>Book)
    async deleteBook(@Args('id',{type:()=>String})id:String){
      return this.bookService.remove(id);
    }



  }
 


  