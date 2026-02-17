import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CartStore } from '../cart/cart.store';
import { OrderService } from '../../core/services/order.service';
import { FormatCurrencyPipe } from '../../shared/utils/format-currency.pipe';

@Component({
  standalone: true,
  selector: 'app-checkout',
  imports: [CommonModule, ReactiveFormsModule, FormatCurrencyPipe],
  templateUrl: './checkout.component.html'
})
export class CheckoutComponent {
  fb = inject(FormBuilder);
  router = inject(Router);
  cart = inject(CartStore);
  orders = inject(OrderService);

  form = this.fb.group({
    fullName: ['', Validators.required],
    address1: ['', Validators.required],
    city: ['', Validators.required],
    country: ['', Validators.required],
    zip: ['', Validators.required],
  });

  placing = false;
  message = '';

  placeOrder(){
    if (this.form.invalid || this.cart.count() === 0) return;
    this.placing = true;
    const items = this.cart.items().map(i => ({ productId: i.product.id, qty: i.qty, price: i.product.price }));
    const total = this.cart.total();
    this.orders.create({ items, total, shippingAddress: this.form.value as any }).subscribe({
      next: (o) => {
        this.message = `Order #${o.id} placed!`;
        this.cart.clear();
        setTimeout(() => this.router.navigate(['/orders']), 750);
      },
      error: (e) => {
        this.message = e?.error?.message || 'Failed to place order';
        this.placing = false;
      }
    });
  }
}
