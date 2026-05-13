import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { ProductsService } from './products.service';

@Controller('products')
export class productController {
  constructor(private readonly productService: ProductsService) {}
  @Post()
  addProduct(
    @Body('title') title: string,
    @Body('description') description: string,
    @Body('price') price: number,
  ): any {
    const createdProduct = this.productService.insertProduct(
      title,
      description,
      price,
    );
    return { id: createdProduct.id };
  }

  @Get()
  getAllProducts(): any {
    return this.productService.getProducts();
  }

  @Get(':id')
  getProductById(@Param('id') id: string) {
    return this.productService.getProductById(id);
  }
}
