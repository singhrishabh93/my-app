import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface ProductDetail {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  imageUrl: string;
  orderId: string;
  orderDate: string;
  orderStatus: string;
  paymentStatus: string;
  shippingAddress: string;
  quantity: number;
  totalPrice: number;
}

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css'
})
export class ProductDetailComponent {
  @Input() product: ProductDetail | null = null;
  @Output() close = new EventEmitter<void>();

  closeDetail() {
    this.close.emit();
  }

  getStatusClass(status: string): string {
    return status.toLowerCase().replace(' ', '-');
  }

  getPaymentStatusClass(status: string): string {
    return status.toLowerCase();
  }
}