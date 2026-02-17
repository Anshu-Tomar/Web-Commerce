import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Product } from '../../shared/models';

@Injectable({ providedIn: 'root' })
export class ProductService {
  constructor(private api: ApiService) {}
  getAll() { return this.api.get<Product[]>('/products'); }
  getById(id: number) { return this.api.get<Product>(`/products/${id}`); }
}
