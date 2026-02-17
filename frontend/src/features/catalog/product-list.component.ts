import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { FormatCurrencyPipe } from '../../shared/utils/format-currency.pipe';
import { CartStore } from '../cart/cart.store';

@Component({
  standalone: true,
  selector: 'app-product-list',
  imports: [CommonModule, RouterLink, FormatCurrencyPipe],
  templateUrl: './product-list.component.html',
  styleUrls: []
})
export class ProductListComponent {
  private api = inject(ProductService);
  cart = inject(CartStore);
  products$ = this.api.getAll();
}
