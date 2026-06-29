/* eslint-disable prettier/prettier */
import { Body, Controller, Post } from '@nestjs/common';
import { UpperasePipe } from 'src/common/pipes/upperase/upperase.pipe';

@Controller('myname')
export class MynameController {
      ///localost//myname/custom is the api 
      @Post('custom')
      transformName(@Body('name', new UpperasePipe()) name: string) {
            return { message: `Received name:${name}` };
      }
}
