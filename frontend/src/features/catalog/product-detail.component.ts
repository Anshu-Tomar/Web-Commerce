import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { switchMap } from 'rxjs/operators';
import { ProductService } from '../../core/services/product.service';
import { FormatCurrencyPipe } from '../../shared/utils/format-currency.pipe';
import { CartStore } from '../cart/cart.store';

@Component({
  standalone: true,
  selector: 'app-product-detail',
  imports: [CommonModule, FormatCurrencyPipe],
  templateUrl: './product-detail.component.html'
})
export class ProductDetailComponent {
  private route = inject(ActivatedRoute);
  private api = inject(ProductService);
  cart = inject(CartStore);
  product$ = this.route.paramMap.pipe(
    switchMap((params) => this.api.getById(Number(params.get('id'))))
  );
}
