import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Developer } from './schema/developer.schema';
import { Project } from './schema/project.schema';
import { title } from 'process';

@Injectable()
export class ProjectService {
      constructor (
            @InjectModel(Developer.name)private developerModel:Model<Developer>,
            @InjectModel(Project.name)private projectModel:Model<Project>,
      )



      async  seed():Promise<{dev1:Developer;dev2:Developer}>{
            const [projectA,projectB] = await Promise.all([
                  this.projectModel.create({title:'Nestjs'}),
                  this.projectModel.create({title:'Monodb '})
            ]),

            const[dev1,dev2] = await Promise.all([
                  this.developerModel.create({
                        name:'tushar',
                        projects:[projectA._id,projectB._id],
                  }),
                  this.developerModel.create({
                        name:'Sharma',
                        projects:[projectA._id]
                  })
            ])
            await Promise.all([
                  this.projectModel.findByIdAndUpdate(projectA._id,{
                        $set:{developers:dev1._id,dev2._id}
                  }),
                  this.projectModel.findByIdAndUpdate(projectB._id,{
                        $set:{developers:dev1._id}
                  })
            ])
            return {dev1,dev2};
      }




      async getDeveloper(id:string):Promise<Developer | null>{
            return this.developerModel.findById(id).populate('projects').lean();
            ///lean() used to return a plain JavaScript object instead of a Mongoose document, which can be more efficient for read operations when you don't need the additional functionality provided by Mongoose documents.
            //lean is fast and considered to b used when you just want to read data and don't need the full Mongoose document functionality.
      }


      async getProject(id:string):Promise<Project | null>{
            return this.projectModel.findById(id).populate('developers').lean();
      }

}
