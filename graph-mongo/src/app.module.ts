/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unnecessary-type-assertion */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { BookModule } from './book/book.module';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { GraphQLModule } from '@nestjs/graphql';


@Module({
  imports: [
    //confi to handle env variables
    ConfigModule.forRoot({ isGlobal: true }),
    ///to use graphql in nestjs we need to import the GraphQLModule and configure it, we can use the forRoot method to configure the module, we need to pass an object with the configuration options, in this case we are using the ApolloDriver as the driver for our graphQL server, we are also specifying the path where the schema file will be generated, and we are also enabling the playground for testing our graphQL queries and mutations.
    GraphQLModule.forRoot<ApolloDriverConfig>({
      //to use apollo as the driver for our graphQL server, we need to specify the driver option in the configuration object, we can use the ApolloDriver from the @nestjs/apollo package as the driver for our graphQL server, this will allow us to use the features of apollo server in our nestjs application.
      driver: ApolloDriver,
      //autoSchemaFile option is used to specify the path where the schema file will be generated, this will allow us to automatically generate the schema file based on the resolvers and the types defined in our application, this will save us time and effort in manually creating the schema file, we can specify the path where we want the schema file to be generated, in this case we are using process.cwd() to get the current working directory and then we are specifying the path to the schema file as src/schema.gql.
      autoSchemaFile: process.cwd() + '/src/schema.gql',
      //sortSchema option is used to sort the schema file, this will make it easier to read and understand the schema file, it will also make it easier to find the types and the resolvers in the schema file, we can set this option to true to enable sorting of the schema file.
      sortSchema: true,
      //playground option is used to enable the playground for testing our graphQL queries and mutations, this will allow us to test our graphQL queries and mutations in a user-friendly interface, we can set this option to true to enable the playground.this will allow use to test on web based platform and protecting us from using third party tools like postman
      playground: true,
    }),
    //connect to mongoDB using mongoose
    MongooseModule.forRoot(process.env.MONOGO_URI!),
    BookModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}



//o test these api we need to do is go to the browser 
// locallhost:3000/graphql