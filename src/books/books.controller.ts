import { Controller, Post, Body, Get, Param, Delete, Query} from '@nestjs/common';
import { BooksService } from './books.service';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}
  @Post()
  addBook(
    @Body('title') title: string,
    @Body('description') description: string,
    @Body('price') price: number,
  ): any {
    const createdBook = this.booksService.insertBook(
      title,
      description,
      price,
    );
    return { id: createdBook.id };
  }

  @Get()
  getAllBooks(): any {
    return this.booksService.getBooks();
  }
  
  @Get('by-title/:title')
  getBookByTitle(@Param('title') title: string) {
    return this.booksService.getBookByTitle(title);
  }

  @Get(':id')
  getBookById(@Param('id') id: string) {
    return this.booksService.getBookById(id);
  }


  @Delete(':id')
  deleteBook(@Param('id') id: string) {
    this.booksService.deleteBook(id);
    return null;
  }


}
