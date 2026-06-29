/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Injectable, NestMiddleware } from '@nestjs/common';
//import these manually
import { Request,Response,NextFunction } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    console.log('[${req.method}] - [${req.originalUrl}]')
    next();
  }
}

// req.url:shows  [/] as path of the route
// req.originalUrl:shows full path
//we willl use this to import the in dynamically over all the methods which will be done through in app.module