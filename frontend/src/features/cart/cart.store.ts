import { Injectable, signal, computed, effect } from '@angular/core';
import { CartItem, Product } from '../../shared/models';

const CART_KEY = 'cart_v1';

@Injectable({ providedIn: 'root' })
export class CartStore {
  private _items = signal<CartItem[]>(JSON.parse(localStorage.getItem(CART_KEY) || '[]'));

  items = computed(() => this._items());
  count = computed(() => this._items().reduce((sum, i) => sum + i.qty, 0));
  total = computed(() => this._items().reduce((sum, i) => sum + i.qty * i.product.price, 0));

  constructor(){
    effect(() => {
      localStorage.setItem(CART_KEY, JSON.stringify(this._items()));
    });
  }

  add(product: Product, qty: number = 1){
    const existing = this._items().find(i => i.product.id === product.id);
    if (existing){
      this._items.update(items => items.map(i => i.product.id === product.id ? ({...i, qty: i.qty + qty}) : i));
    } else {
      this._items.update(items => [...items, { product, qty }]);
    }
  }

  remove(productId: number){
    this._items.update(items => items.filter(i => i.product.id !== productId));
  }

  updateQty(productId: number, qty: number){
    if (qty <= 0) return this.remove(productId);
    this._items.update(items => items.map(i => i.product.id === productId ? ({...i, qty}) : i));
  }

  clear(){ this._items.set([]); }
}
