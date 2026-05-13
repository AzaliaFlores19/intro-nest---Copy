import { Product } from './products.model';
import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class ProductsService {
  products: Product[] = [];
  insertProduct(title: string, description: string, price: number) {
    const newProduct = new Product(
      new Date().getMilliseconds().toString(),
      title,
      description,
      price,
    );
    this.products.push(newProduct);
    return newProduct;
  }
  getProducts() {
    return [...this.products];
  }
  getProductById(id: string) {
    const product = this.products.find((prod) => prod.id === id);
    if (!product) {
      throw new NotFoundException('Product not found');
    }
    return { ...product };
  }
}
