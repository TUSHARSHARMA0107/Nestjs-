import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [
    ThrottleModule.forRoot({
      throttlers:[
      {  name:'default',
        ttl:seconds(60),
        limit:10
      }
      ],
      errorMessage:'Too many requests, please try again later.',
    }),
  
  ],
  controllers: [AppController],
  providers: [AppService,{
    provide:APP_GUARD,
    useClass: ThrottleGuard
  }],
})
export class AppModule {}




