import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrdersService, OrderDisplay } from './orders.service';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.css'
})
export class OrdersComponent implements OnInit {
  orders: OrderDisplay[] = [];
  filteredOrders: OrderDisplay[] = [];
  activeFilter = 'all';

  constructor(private ordersService: OrdersService) {}

  ngOnInit() {
    this.loadOrders();
  }

  loadOrders() {
    this.ordersService.getOrders().subscribe({
      next: (orders) => {
        this.orders = orders;
        this.applyFilter();
      },
      error: (error) => {
        console.error('Error loading orders:', error);
      }
    });
  }

  setActiveFilter(filter: string) {
    this.activeFilter = filter;
    this.applyFilter();
  }

  applyFilter() {
    switch (this.activeFilter) {
      case 'all':
        this.filteredOrders = this.orders;
        break;
      case 'active':
        this.filteredOrders = this.orders.filter(order => 
          order.orderStatus === 'Delivered' || order.orderStatus === 'Shipped' || order.orderStatus === 'Confirmed'
        );
        break;
      case 'pending':
        this.filteredOrders = this.orders.filter(order => 
          order.orderStatus === 'Processing' || order.action === 'Pending'
        );
        break;
      case 'cancelled':
        this.filteredOrders = this.orders.filter(order => 
          order.orderStatus === 'Cancelled' || order.action === 'Cancelled'
        );
        break;
      default:
        this.filteredOrders = this.orders;
    }
  }

  getFilterCount(filter: string): number {
    switch (filter) {
      case 'all':
        return this.orders.length;
      case 'active':
        return this.orders.filter(order => 
          order.orderStatus === 'Delivered' || order.orderStatus === 'Shipped' || order.orderStatus === 'Confirmed'
        ).length;
      case 'pending':
        return this.orders.filter(order => 
          order.orderStatus === 'Processing' || order.action === 'Pending'
        ).length;
      case 'cancelled':
        return this.orders.filter(order => 
          order.orderStatus === 'Cancelled' || order.action === 'Cancelled'
        ).length;
      default:
        return 0;
    }
  }

  getActionButtonClass(action: string): string {
    switch (action) {
      case 'View Shipments':
        return 'view-shipments';
      case 'Ship Order':
        return 'ship-order';
      case 'Pending':
        return 'pending';
      case 'Cancelled':
        return 'cancelled';
      default:
        return '';
    }
  }

  handleAction(order: OrderDisplay) {
    console.log('Action clicked for order:', order);
    // Handle the action based on the order status
  }
}
