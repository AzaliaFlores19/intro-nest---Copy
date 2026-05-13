import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsModule } from './products/products.module';
//nest funciona encima de express
@Module({
  imports: [ProductsModule],
  controllers: [AppController], //solo manda y recibe respuestas
  providers: [AppService],
})
export class AppModule {}
