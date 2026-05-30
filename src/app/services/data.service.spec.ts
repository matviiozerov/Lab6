import { TestBed } from '@angular/core/testing';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { DataService } from './data.service';
import { Car } from '../models/vehicles';

describe('DataService (CRUD & RxJS)', () => {
  let service: DataService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        DataService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(DataService);
    httpMock = TestBed.inject(HttpTestingController);
    
    const req = httpMock.expectOne('https://api.jsonbin.io/v3/b/6a1b091c21f9ee59d29e26b4');
    req.flush({ record: [] }); 
  });

  afterEach(() => {
    httpMock.verify();
  });

  // ДОДАНО: Тестування гілки `response.record || response` коли приходить просто масив
  it('повинен завантажувати дані, якщо API повертає прямий масив (без record)', () => {
    service.loadVehicles(); // Викликаємо ще раз
    const req = httpMock.expectOne('https://api.jsonbin.io/v3/b/6a1b091c21f9ee59d29e26b4');
    // Імітуємо відповідь без поля record
    req.flush([{ type: 'Car', id: 10, brand: 'A', model: 'B', pricePerDay: 100 }]); 
    
    expect(service.vehiclesSignal().length).toBe(1);
  });

  it('повинен додавати, оновлювати і видаляти транспорт', () => {
    const car1 = new Car(1, 'BrandA', 'ModelA', 100);
    service.addVehicle(car1);
    expect(service.vehiclesSignal().length).toBe(1);

    const updatedCar = new Car(1, 'BrandB', 'ModelA', 200);
    service.updateVehicle(updatedCar);
    expect(service.vehiclesSignal()[0].brand).toBe('BrandB');

    // ДОДАНО: Перевірка гілки `v.id !== updatedVehicle.id` у мапі
    const car2 = new Car(2, 'BrandC', 'ModelC', 300);
    service.addVehicle(car2);
    service.updateVehicle(new Car(1, 'BrandD', 'ModelA', 200));
    expect(service.vehiclesSignal().find(v => v.id === 2)?.brand).toBe('BrandC'); // Інше авто не змінилось

    service.deleteVehicle(1);
    expect(service.vehiclesSignal().length).toBe(1);
  });

  // ДОДАНО: Тестування роботи BehaviorSubject
  it('повинен оновлювати масив обраних категорій', () => {
    service.setCategories(['Car', 'Bicycle']);
    expect(service.selectedCategories$.getValue()).toEqual(['Car', 'Bicycle']);
  });

  it('повинен оновлювати рядок пошуку', () => {
    service.setSearchTerm('BMW');
    expect(service.searchTerm$.getValue()).toBe('BMW');
  });
});