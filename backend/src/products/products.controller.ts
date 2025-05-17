import { Controller, Post, Body, HttpException, HttpStatus } from '@nestjs/common';
import { ProductsService } from './products.service';
import { FetchProductsDto } from './dto/fetch-products.dto';

@Controller('api/products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  async getProducts(@Body() dto: FetchProductsDto) {
    if (!dto.query_url) {
      throw new HttpException('query_url is required', HttpStatus.BAD_REQUEST);
    }
    return this.productsService.fetchProducts(dto.query_url);
  }
}
