/* eslint-disable prettier/prettier */
import { MiddlewareConsumer, Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';

import { ProductService } from './product/product.service';
import { ProductController } from './product/product.controller';
import { StudentModule } from './student/student.module';
import { CustomerModule } from './customer/customer.module';
import { MynameController } from './myname/myname.controller';
import { UserRolesController } from './user-roles/user-roles.controller';
import { ExceptionController } from './exception/exception.controller';
import { LoggerMiddleware } from './middleware/logger/logger.middleware';

@Module({
  imports: [StudentModule, CustomerModule],
  controllers: [AppController, ProductController, MynameController, UserRolesController, ExceptionController],
  providers: [AppService, ProductService],
})
export class AppModule {
  configure(consumer:MiddlewareConsumer){
    consumer.apply(LoggerMiddleware).forRoutes('*');

    // we have made this middleware code meaning like we will be using the before any request enter the route it will be aaccess here by LoggeerMiddleware which will make it check for all avaliable routes and as using forRoutes('*') which means this will be imported for all routes 
  }
}
