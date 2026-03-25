import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  getAllProducts() {
    return { products: this.productsService.getProducts() };
  }

  @Get(':id')
  getProductbyId(@Param('id') prodId: string) {
    return this.productsService.getSingleProduct(prodId);
  }

  @Post()
  addProduct(
    @Body('title') prodTitle: string,
    @Body('description') prodDesc: string,
    @Body('price') prodPrice: number,
  ) {
    const id = this.productsService.insertProduct(
      prodTitle,
      prodDesc,
      prodPrice,
    );
    return { id };
  }

  @Post('add2')
  addProduct2(
    @Body() product: { title: string; description: string; price: number },
  ) {
    const id = this.productsService.insertProduct(
      product.title,
      product.description,
      product.price,
    );
    return { id };
  }

  @Patch(':id')
  updateProduct(
    @Param(':id') prodId: string,
    @Body() product: { title: string; description: string; price: number },
  ) {
    const updatedProduct = this.productsService.updateProduct(
      prodId,
      product.title,
      product.description,
      product.price,
    );
    return { updatedProduct };
  }

  @Delete(':id')
  deleteProduct(@Param('id') prodId: string) {
    const products = this.productsService.deleteProduct(prodId);
    return { products };
  }
}
