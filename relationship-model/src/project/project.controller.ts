/* eslint-disable prettier/prettier */
import { Controller, Get, Post } from '@nestjs/common';
import { ProjectService } from './project.service';

@Controller('project')
export class ProjectController {
      constructor(private readonly service:ProjectService){}

      @Post('seed')
      createProject(){
            return this.service.seed();
      }

      @Get('project')
      getAllProject(){
            return this.service.getProject();
      }

      @Get('developer')
            getAllDeveloper(){
                  return this.service.getDeveloper();

            }
      
}
