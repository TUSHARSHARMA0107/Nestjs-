import { Controller } from '@nestjs/common';
import { LibraryService } from './library.service';
import { threadId } from 'worker_threads';

@Controller('library')
export class LibraryController {
      constructor(private readonly libraryService:LibraryService){}


      @Post()
      createLibrary(){
            return this.libraryService.createLibrary();
      }

      @Get()
      getAllLibrary(){
            return this.libraryService.getLibrary();
      }
}
