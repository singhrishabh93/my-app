import { Component, signal } from '@angular/core';
import { OrdersComponent } from './orders.component';

@Component({
  selector: 'app-root',
  imports: [OrdersComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-app');
}
