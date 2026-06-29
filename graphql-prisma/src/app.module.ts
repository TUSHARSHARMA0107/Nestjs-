/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { BookModule } from './book/book.module';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloBaseDriver } from 'node_modules/@nestjs/apollo/dist/drivers/apollo-base.driver';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';

@Module({
  imports: [GraphQLModule.forRoot<ApolloDriverConfig>({
    driver:ApolloDriver,
    autoSchemaFile:join(process.cwd(),'scr/schema.gql'),
    sortSchema:true,
    playground:true
  }),
  PrismaModule, 
  BookModule
],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}



///install command npm i @nestjs/graphql @nestjs/apollo graphql apollo-server-express
///install prisma:npm i prisma --save-dev  (--save --dev tells us to run this only in the development phase)
///npm i @prisma/client,npx prisma init