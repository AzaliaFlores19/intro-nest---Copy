import { Book} from './books.model';
import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class BooksService {
  books: Book[] = [];
  insertBook(title: string, description: string, price: number) {
    const newBook = new Book(
      new Date().getMilliseconds().toString(),
      title,
      description,
      price,
    );
    this.books.push(newBook);
    return newBook;
  }
  getBooks() {
    return [...this.books];
  }
  getBookById(id: string) {
    const book = this.books.find((b) => b.id === id);
    if (!book) {
      throw new NotFoundException('Book not found');
    }
    return { ...book };
  }

  getBookByTitle(title: string) {
    const book = this.books.find((b) => b.title === title);
    if (!book) {
      throw new NotFoundException('Book not found');
    }
    return { ...book };
  }

  deleteBook(id: string) {
    const bookIndex = this.books.findIndex((b) => b.id === id);
    if (bookIndex === -1) {
      throw new NotFoundException('Book not found');
    }
    this.books.splice(bookIndex, 1);
  }
}
