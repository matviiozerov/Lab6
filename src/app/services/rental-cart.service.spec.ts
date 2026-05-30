import { TestBed } from '@angular/core/testing';
import { RentalCartService } from './rental-cart.service';
import { Car } from '../models/vehicles';

describe('RentalCartService', () => {
  let service: RentalCartService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RentalCartService);
  });

  it('повинен додавати авто до кошика', () => {
    const mockCar = new Car('1', 'BMW', 'X5', 1500);
    service.addToCart(mockCar, 2); // оренда на 2 дні

    expect(service.cartItems().length).toBe(1);
    expect(service.totalPrice()).toBe(3000); // 1500 * 2
  });

  it('повинен видаляти авто з кошика', () => {
    const mockCar = new Car('1', 'BMW', 'X5', 1500);
    service.addToCart(mockCar, 1);
    service.removeFromCart('1');

    expect(service.cartItems().length).toBe(0);
    expect(service.totalPrice()).toBe(0);
  });
});