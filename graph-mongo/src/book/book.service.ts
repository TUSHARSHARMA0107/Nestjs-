import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Book } from './model/book.model';
import { CreateBookInput } from './dto/create-book.input';
import { Model } from 'mongoose';
import { UpdateBookInput } from './dto/update-book.input';

@Injectable()
export class BookService {
      constructor(@InjectModel(Book.name) private bookModel: Model<Book>) {}

      async create(createBookInput: CreateBookInput):
       Promise<Book> {
        const createdBook = new this.bookModel(createBookInput);
        return createdBook.save();
      }


  async findAll(): Promise<Book[]> {
        return this.bookModel.find().exec();
      }

      async findOne(id: string): Promise<Book> {
        const book = await this.bookModel.findById(id).exec();
        if (!book) {
          throw new Error(`Book with id ${id} not found`);
        }
            return book;
      }

      async update(id: string, updateBookInput: UpdateBookInput): Promise<Book> {
        const existingBook = await this.bookModel.findById(updateBookInput.id).exec();
        if (!existingBook) {
          // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
          throw new Error(`Book with id ${updateBookInput.id} not found`);
        }
        Object.assign(existingBook, updateBookInput);
        return existingBook.save();
      }

      async remove(id: string): Promise<Book> {
        const deletedBook = await this.bookModel.findByIdAndDelete(id);
            if (!deletedBook) {
              throw new Error(`Book with id ${id} not found`);
            }
            // eslint-disable-next-line prettier/prettier
            return deletedBook;
  }
}
