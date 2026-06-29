/* eslint-disable prettier/prettier */
import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from 'generated/prisma/client';


//this is created to handel the connection to the database and also to handle the prisma client instance, we will use this service to inject the prisma client instance in our resolvers and services, this will allow us to use the prisma client instance to interact with the database and perform CRUD operations on our data, we will also use this service to handle the connection to the database and also to handle the disconnection from the database when the application is closed, this will help us to avoid memory leaks and also to avoid connection issues with the database.

@Injectable()
export class PrismaService  extends PrismaClient implements OnModuleInit,OnModuleDestroy{
    
      async onModuleInit() {
            await this.$connect();
      }

      async onModuleDestroy() {
          await this.$disconnect();
      }

}
