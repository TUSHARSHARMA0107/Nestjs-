/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Book } from './schema/book.schema';
import { Model } from 'mongoose';
import { Library } from './schema/library.schema';

@Injectable()
export class LibraryService {
      constructor(
            @InjectModel(Book.name) private bookModel:Model<Book>,
            @InjectModel(Library.name) private libraryModel:Model<Library>,
){}

async createLibrary():Promise<Library>{
      const book1 = await this.bookModel.create({
            title:'nestjs',author:'google'
      })
      const book2 =await this.bookModel.create({
            title:'js',author:'google'
      })
      const library = new this.libraryModel({
            name:'Central Library',
            books:[book1_id,book2_id]
      })
      return library.save();
}

async getLibrary():Promise<Library[]>{
      return this.libraryModel.find().populate('book').exec();
}
}
