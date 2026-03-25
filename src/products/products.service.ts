import { Injectable, NotFoundException } from '@nestjs/common';
import { Product } from './product.model';

@Injectable()
export class ProductsService {
  constructor() {}

  products: Product[] = [];

  insertProduct(title: string, description: string, price: number) {
    const id = Math.random().toString();
    const newProduct = new Product(id, title, description, price);
    this.products.push(newProduct);
    return id;
  }

  getProducts() {
    return [...this.products];
  }

  getSingleProduct(prodId: string) {
    const product = this.products.find((prod) => prod.id === prodId);
    if (!product) {
      throw new NotFoundException('Product not found');
    }
    return { ...product };
  }

  updateProduct(
    prodId: string,
    title: string,
    description: string,
    price: number,
  ) {
    const product = this.products.find((prod) => prod.id === prodId);
    if (!product) {
      throw new NotFoundException('Product not found');
    }
    const updatedProduct = { ...product };
    if (title) {
      updatedProduct.title = title;
    }
    if (description) {
      updatedProduct.description = description;
    }
    if (price) {
      updatedProduct.price = price;
    }
    const productIndex = this.products.findIndex((prod) => prod.id === prodId);
    this.products[productIndex] = updatedProduct;
    return updatedProduct;
  }

  deleteProduct(prodId: string) {
    this.products = this.products.filter((prod) => prod.id !== prodId);
    return this.products;
  }
}
