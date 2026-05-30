import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule, ModalController } from '@ionic/angular';
import { ItemListComponent } from './item-list.component';
import { DataService } from '../../services/data.service';
import { Car, Truck } from '../../models/vehicles'; 
import { signal } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

describe('ItemListComponent', () => {
  let component: ItemListComponent;
  let fixture: ComponentFixture<ItemListComponent>;
  let mockDataService: any;
  let mockModalController: any;

  let modalCtrl: ModalController; // Додай цю змінну біля component та fixture

  beforeEach(waitForAsync(() => {
    mockDataService = {
      vehiclesSignal: signal([]),
      categoriesSignal: signal([]),
      selectedCategories$: new BehaviorSubject<string[]>([]),
      searchTerm$: new BehaviorSubject<string>(''),
      setCategories: jasmine.createSpy('setCategories'),
      setSearchTerm: jasmine.createSpy('setSearchTerm'),
      addVehicle: jasmine.createSpy('addVehicle'),
      updateVehicle: jasmine.createSpy('updateVehicle'),
      deleteVehicle: jasmine.createSpy('deleteVehicle')
    };

    TestBed.configureTestingModule({
      imports: [IonicModule.forRoot(), ItemListComponent],
      providers: [
        { provide: DataService, useValue: mockDataService }
        // Ми прибрали мок ModalController з providers
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ItemListComponent);
    component = fixture.componentInstance;

    // ШПИГУЄМО ЗА РЕАЛЬНИМ КОНТРОЛЕРОМ:
    modalCtrl = TestBed.inject(ModalController);
    spyOn(modalCtrl, 'create').and.returnValue(Promise.resolve({
      present: jasmine.createSpy('present')
    } as any));

    fixture.detectChanges();
  }));

  it('повинен успішно створюватися', () => {
    expect(component).toBeTruthy();
  });

  it('isCargoCarrier має правильно визначати вантажівку', () => {
    const truck = new Truck('1', 'MAN', 'TGX', 1000, 20);
    const car = new Car('2', 'BMW', 'X5', 500);
    
    expect(component.isCargoCarrier(truck)).toBeTrue();
    expect(component.isCargoCarrier(car)).toBeFalse();
  });

  it('onCategoriesChange має викликати setCategories у сервісі', () => {
    const mockEvent = { detail: { value: ['Car', 'Truck'] } };
    component.onCategoriesChange(mockEvent);
    expect(mockDataService.setCategories).toHaveBeenCalledWith(['Car', 'Truck']);
  });

  it('onSearchChange має оновлювати пошук (з текстом і без)', () => {
    // Гілка: є текст
    component.onSearchChange({ target: { value: 'Audi' } });
    expect(mockDataService.setSearchTerm).toHaveBeenCalledWith('Audi');

    // Гілка: тексту немає (undefined/null)
    component.onSearchChange({ target: { value: null } });
    expect(mockDataService.setSearchTerm).toHaveBeenCalledWith('');
  });

  it('openManageCategories має відкривати модальне вікно', async () => {
    await component.openManageCategories();
    // Було: expect(mockModalController.create).toHaveBeenCalled();
    // Стало:
    expect(modalCtrl.create).toHaveBeenCalled(); 
  });

  it('deleteItem має викликати deleteVehicle', () => {
    // id тепер рядок ('item_1' замість 1)
    component.deleteItem('item_1');
    expect(mockDataService.deleteVehicle).toHaveBeenCalledWith('item_1');
  });

  
  // --- ДОДАТКОВІ ТЕСТИ ДЛЯ ПОКРИТТЯ ЛОГІКИ ФІЛЬТРАЦІЇ ---

  it('повинен фільтрувати список за категорією', () => {
    const car = new Car('1', 'Toyota', 'Camry', 1000);
    const truck = new Truck('2', 'MAN', 'TGX', 3000, 20);
    mockDataService.vehiclesSignal.set([car, truck]);
    
    mockDataService.selectedCategories$.next(['Truck']);
    mockDataService.searchTerm$.next('');
    
    fixture.detectChanges();

    // ДОДАНО: || [] захищає від помилки 'undefined'
    const filtered = component.filteredVehicles() || []; 
    expect(filtered.length).toBe(1);
    expect(filtered[0].type).toBe('Truck');
  });

  it('повинен фільтрувати список за рядком пошуку (незалежно від регістру)', () => {
    const car1 = new Car('1', 'Toyota', 'Camry', 1000);
    const car2 = new Car('2', 'Honda', 'Civic', 800);
    mockDataService.vehiclesSignal.set([car1, car2]);
    
    mockDataService.selectedCategories$.next([]);
    mockDataService.searchTerm$.next('honda'); 
    
    fixture.detectChanges();

    const filtered = component.filteredVehicles() || []; 
    expect(filtered.length).toBe(1);
    expect(filtered[0].brand).toBe('Honda');
  });

  it('повинен фільтрувати список за двома умовами одночасно (категорія + пошук)', () => {
    const car1 = new Car('1', 'Toyota', 'Camry', 1000);
    const car2 = new Car('2', 'Honda', 'Civic', 800);
    const truck = new Truck('3', 'Toyota', 'Dyna', 2000, 5);
    
    mockDataService.vehiclesSignal.set([car1, car2, truck]);
    
    mockDataService.selectedCategories$.next(['Truck']);
    mockDataService.searchTerm$.next('toyota');
    
    fixture.detectChanges();

    const filtered = component.filteredVehicles() || []; 
    expect(filtered.length).toBe(1);
    expect(filtered[0].type).toBe('Truck');
    expect(filtered[0].brand).toBe('Toyota');
  });

  it('повинен повертати пустий масив, якщо нічого не знайдено', () => {
    const car = new Car('1', 'Toyota', 'Camry', 1000);
    mockDataService.vehiclesSignal.set([car]);
    
    mockDataService.selectedCategories$.next([]);
    mockDataService.searchTerm$.next('Ferrari');
    
    fixture.detectChanges();

    const filtered = component.filteredVehicles() || []; 
    expect(filtered.length).toBe(0);
  });

});