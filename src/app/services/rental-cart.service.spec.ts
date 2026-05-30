import { TestBed } from '@angular/core/testing';
import { RentalCartService } from './rental-cart.service';
import { Car } from '../models/vehicles';

describe('RentalCartService', () => {
  let service: RentalCartService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RentalCartService);
  });

  it('повинен створюватися', () => {
    expect(service).toBeTruthy();
  });

  it('повинен додавати авто до кошика і рахувати загальну вартість', () => {
    const mockCar = new Car('1', 'BMW', 'X5', 1500);
    service.addToCart(mockCar, 2); // Оренда на 2 дні

    expect(service.cartItems().length).toBe(1);
    expect(service.cartItems()[0].days).toBe(2);
    expect(service.totalPrice()).toBe(3000); // 1500 * 2
  });

  it('не повинен додавати одне і те ж авто двічі', () => {
    const mockCar = new Car('1', 'BMW', 'X5', 1500);
    service.addToCart(mockCar, 1);
    service.addToCart(mockCar, 3); // Спроба додати ще раз

    expect(service.cartItems().length).toBe(1);
  });

  it('повинен видаляти авто з кошика за ID', () => {
    const mockCar = new Car('1', 'BMW', 'X5', 1500);
    service.addToCart(mockCar, 1);
    service.removeFromCart('1');

    expect(service.cartItems().length).toBe(0);
    expect(service.totalPrice()).toBe(0);
  });

  it('повинен очищати весь кошик при виклику clearCart()', () => {
    const mockCar1 = new Car('1', 'BMW', 'X5', 1500);
    const mockCar2 = new Car('2', 'Audi', 'A6', 1200);
    
    service.addToCart(mockCar1, 1);
    service.addToCart(mockCar2, 1);
    
    expect(service.cartItems().length).toBe(2);
    
    service.clearCart();

    expect(service.cartItems().length).toBe(0);
    expect(service.totalPrice()).toBe(0);
  });
});