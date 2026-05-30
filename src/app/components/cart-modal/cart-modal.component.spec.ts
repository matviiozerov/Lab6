import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { CartModalComponent } from './cart-modal.component';
import { IonicModule, ModalController } from '@ionic/angular';
import { RentalCartService } from '../../services/rental-cart.service';

describe('CartModalComponent', () => {
  let component: CartModalComponent;
  let fixture: ComponentFixture<CartModalComponent>;
  let modalCtrl: ModalController;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [CartModalComponent, IonicModule.forRoot()],
      providers: [RentalCartService]
    }).compileComponents();

    fixture = TestBed.createComponent(CartModalComponent);
    component = fixture.componentInstance;
    
    // Замість підміни провайдера, беремо реальний контролер і шпигуємо за ним:
    modalCtrl = TestBed.inject(ModalController);
    spyOn(modalCtrl, 'dismiss').and.returnValue(Promise.resolve(true));

    fixture.detectChanges();
  }));

  it('повинен створюватися', () => {
    expect(component).toBeTruthy();
  });

  it('повинен закривати модальне вікно при виклику close()', () => {
    component.close();
    expect(modalCtrl.dismiss).toHaveBeenCalled();
  });

  it('повинен очищати кошик і закривати вікно при оформленні замовлення (checkout)', () => {
    const cartService = TestBed.inject(RentalCartService);
    spyOn(cartService, 'clearCart'); 
    
    component.checkout();
    
    expect(cartService.clearCart).toHaveBeenCalled();
    expect(modalCtrl.dismiss).toHaveBeenCalled();
  });
});