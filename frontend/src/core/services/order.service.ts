import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Order } from '../../shared/models';

@Injectable({ providedIn: 'root' })
export class OrderService {
  constructor(private api: ApiService) {}
  create(order: Partial<Order>) { return this.api.post<Order>('/orders', order); }
  mine() { return this.api.get<Order[]>('/orders'); }
}
