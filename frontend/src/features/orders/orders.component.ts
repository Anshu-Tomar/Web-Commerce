import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../core/services/order.service';
import { FormatCurrencyPipe } from '../../shared/utils/format-currency.pipe';

@Component({
  standalone: true,
  selector: 'app-orders',
  imports: [CommonModule, FormatCurrencyPipe],
  templateUrl: './orders.component.html'
})
export class OrdersComponent {
  orders = inject(OrderService).mine();
}
