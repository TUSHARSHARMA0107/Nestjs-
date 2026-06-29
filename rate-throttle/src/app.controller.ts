import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @throttle(default:{limit:5,ttl:60000})
  getHello(): string {
    return this.appService.getHello();
  }
}
//60000 because ttl is in milliseconds and 60 seconds is 60000 milliseconds