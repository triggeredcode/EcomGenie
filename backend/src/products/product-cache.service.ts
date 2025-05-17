import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductCacheService {
  private store = new Map<string, any>();
  private _apiCallCount = 0;

  get apiCallCount() {
    return this._apiCallCount;
  }

  get(key: string): any | undefined {
    return this.store.get(key);
  }

  set(key: string, value: any): void {
    this._apiCallCount++;
    this.store.set(key, value);
  }

  clear(): void {
    this.store.clear();
    this._apiCallCount = 0;
  }
}
