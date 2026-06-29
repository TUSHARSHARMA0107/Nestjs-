/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import { Controller, Get, Param, ParseIntPipe, UseFilters } from '@nestjs/common';
import { HttpExceptionFilter } from 'src/filters/http-exception/http-exception.filter';

@Controller('exception')
@UseFilters(HttpExceptionFilter)
export class ExceptionController {
      @Get('hello/:id')
      getHello(@Param('id', ParseIntPipe) id:number){
return{Message:' Your ID is : ${id}'}
}
}

//here if the :id given is number then the controller will execute and if id is not a number then it will be catched by ParseIntPipe and then handled by the HttpExceptionFiter where the response will be send     response.status(status).json({
      // statusCode:status,
      // timestamp:new Date().toISOString(), //provide in yyyy/dd/mm time
      // path:request.url,
      // message:exception.message

