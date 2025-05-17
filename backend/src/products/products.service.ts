import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { ProductCacheService } from './product-cache.service';

@Injectable()
export class ProductsService {
  private readonly logger = new Logger(ProductsService.name);
  private readonly isProduction: boolean;

  constructor(
    private readonly config: ConfigService,
    private readonly cache: ProductCacheService,
  ) {
    this.isProduction =
      this.config.get('NODE_ENV') === 'production' ||
      this.config.get('VERCEL_ENV') === 'production';
  }

  async fetchProducts(queryUrl: string) {
    const cacheKey = `product_description_${queryUrl}`;
    const cached = this.cache.get(cacheKey);

    if (!this.isProduction && cached) {
      this.logger.log('Cache hit');
      return cached;
    }

    const params = {
      api_key: this.config.get<string>('SCRAPER_API_KEY'),
      url: queryUrl,
      autoparse: 'true',
      country_code: 'us',
      device_type: 'desktop',
      session_number: String(this.config.get('SESSION_NUMBER') || 1),
    };

    const { data } = await axios.get('https://api.scraperapi.com', { params });

    if (!this.isProduction) {
      this.cache.set(cacheKey, data);
      this.logger.log(`Cache miss — total API calls: ${this.cache.apiCallCount}`);
    }

    return data;
  }
}
