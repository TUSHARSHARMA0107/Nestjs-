/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { ArgumentsHost, Catch, ExceptionFilter } from '@nestjs/common';
import { Request, Response } from 'express';


@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    //we use switchToHttp because we want to let them know that we want to access the http request and do the error handlding(filter) and we are not working on websockets
    const ctx= host.switchToHttp();

    //we imppor Request and Response from express and we will be storing the provided information into respective request and response variable like storing whole res and req information
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
  
    const status = exception.getStatus();

    response.status(status).json({
      statusCode:status,
      timestamp:new Date().toISOString(), //provide in yyyy/dd/mm time
      path:request.url,
      message:exception.message,

    })
  }
}
