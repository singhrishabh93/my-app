import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

export interface Product {
  id: string;
  name: string;
  Price: number;
  Category: string;
  Description: string;
  ImageURL: string;
}

export interface Order {
  id: string;
  userId: string;
  products: Array<{
    productId: string;
    quantity: number;
  }>;
  totalPrice: number;
  orderDate: string;
  ShippingAddress: string;
  orderStatus: string;
  paymentStatus: string;
  paymentId: string;
}

export interface OrderDisplay {
  id: string;
  productName: string;
  itemsNo: string;
  incoming: number;
  category: string;
  date: string;
  quantity: number;
  price: number;
  paid: boolean;
  action: string;
  orderStatus: string;
}

@Injectable({
  providedIn: 'root'
})
export class OrdersService {
  private dbUrl = 'assets/db.json';
  private originalData: any = null;

  constructor(private http: HttpClient) {}

  getOrders(): Observable<OrderDisplay[]> {
    return this.http.get<any>(this.dbUrl).pipe(
      map(data => {
        this.originalData = data; // Store original data
        const orders = data.OrdersList || [];
        const products = data.ProductsList || [];
        
        return orders.map((order: Order) => {
          const product = products.find((p: Product) => p.id === order.products[0]?.productId);
          const totalQuantity = order.products.reduce((sum, p) => sum + p.quantity, 0);
          
          return {
            id: order.id,
            productName: product?.name || 'Unknown Product',
            itemsNo: `HK${order.id}`,
            incoming: Math.floor(Math.random() * 20) + 10, // Random incoming quantity
            category: product?.Category || 'Unknown',
            date: this.formatDate(order.orderDate),
            quantity: totalQuantity,
            price: order.totalPrice,
            paid: order.paymentStatus === 'Paid',
            action: this.getActionText(order.orderStatus),
            orderStatus: order.orderStatus
          };
        });
      }),
      catchError(error => {
        console.error('Error loading orders:', error);
        // Return empty array if there's an error
        return of([]);
      })
    );
  }

  getProducts(): Observable<Product[]> {
    return this.http.get<any>(this.dbUrl).pipe(
      map(data => data.ProductsList || []),
      catchError(error => {
        console.error('Error loading products:', error);
        return of([]);
      })
    );
  }

  getOriginalOrderData(): Order[] {
    return this.originalData?.OrdersList || [];
  }

  private formatDate(dateString: string): string {
    const date = new Date(dateString);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const day = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  }

  private getActionText(status: string): string {
    switch (status) {
      case 'Delivered':
        return 'View Shipments';
      case 'Shipped':
        return 'Ship Order';
      case 'Processing':
        return 'Pending';
      case 'Confirmed':
        return 'View Shipments';
      default:
        return 'Cancelled';
    }
  }
}
