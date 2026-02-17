import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'money', standalone: true })
export class FormatCurrencyPipe implements PipeTransform {
  transform(value: number, currency: string = 'USD', locale: string = 'en-US') {
    try {
      return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(value || 0);
    } catch {
      return `$${(value || 0).toFixed(2)}`;
    }
  }
}
