import { Injectable, signal, computed } from '@angular/core';
import { IVehicle } from '../models/vehicle.interface';

export interface CartItem {
  vehicle: IVehicle;
  days: number;
}

@Injectable({
  providedIn: 'root'
})
export class RentalCartService {
  public cartItems = signal<CartItem[]>([]);

  // Автоматично рахує загальну суму
  public totalPrice = computed(() => {
    return this.cartItems().reduce((sum, item) => sum + (item.vehicle.pricePerDay * item.days), 0);
  });

  addToCart(vehicle: IVehicle, days: number = 1) {
    // Перевіряємо, чи авто вже в кошику
    const current = this.cartItems();
    if (!current.find(item => item.vehicle.id === vehicle.id)) {
      this.cartItems.set([...current, { vehicle, days }]);
    }
  }

  removeFromCart(vehicleId: string) {
    this.cartItems.update(items => items.filter(item => item.vehicle.id !== vehicleId));
  }

  clearCart() {
    this.cartItems.set([]);
  }
}