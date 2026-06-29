import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ServiceModule } from './service/service.module';
import { UserModule } from './user/user.module';
import { EmployeeModule } from './employee/employee.module';
import { ProductModule } from './product/product.module';
import { LibraryModule } from './library/library.module';
import { ProjectModule } from './project/project.module';

@Module({
  imports: [ServiceModule, UserModule, EmployeeModule, ProductModule, LibraryModule, ProjectModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
