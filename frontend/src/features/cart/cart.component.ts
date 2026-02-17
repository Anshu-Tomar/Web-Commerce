import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartStore } from './cart.store';
import { FormatCurrencyPipe } from '../../shared/utils/format-currency.pipe';

@Component({
  standalone: true,
  selector: 'app-cart',
  imports: [CommonModule, RouterLink, FormatCurrencyPipe],
  templateUrl: './cart.component.html'
})
export class CartComponent {
  cart = inject(CartStore);
}
