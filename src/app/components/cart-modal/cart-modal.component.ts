import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ModalController } from '@ionic/angular';
import { RentalCartService } from '../../services/rental-cart.service';
import { addIcons } from 'ionicons';
import { trash, cartOutline } from 'ionicons/icons'

@Component({
  selector: 'app-cart-modal',
  templateUrl: './cart-modal.component.html',
  styleUrls: ['./cart-modal.component.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class CartModalComponent {
  // Інжектуємо сервіс кошика, щоб шаблон мав прямий доступ до сигналів cartItems та totalPrice
  public cartService = inject(RentalCartService);
  private modalCtrl = inject(ModalController);

constructor() {
  addIcons({ trash, cartOutline });
}

  close() {
    this.modalCtrl.dismiss();
  }

  checkout() {
    console.log('Оформлено оренду для:', this.cartService.cartItems());
    this.cartService.clearCart();
    this.close();
  }
}