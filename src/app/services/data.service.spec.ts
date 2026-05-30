import { TestBed } from '@angular/core/testing';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { DataService } from './data.service';
import { Car } from '../models/vehicles';

describe('DataService (CRUD Signals)', () => {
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
    
    // Перехоплюємо первинний GET-запит із конструктора, щоб тест не зависав
    const req = httpMock.expectOne('https://api.jsonbin.io/v3/b/6a1b091c21f9ee59d29e26b4');
    req.flush({ record: [] }); 
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('повинен додавати новий транспорт (addVehicle)', () => {
    const newCar = new Car(99, 'TestBrand', 'TestModel', 500);
    service.addVehicle(newCar);
    
    const vehicles = service.vehiclesSignal();
    expect(vehicles.length).toBe(1);
    expect(vehicles[0].id).toBe(99);
    expect(vehicles[0].brand).toBe('TestBrand');
  });

  it('повинен оновлювати існуючий транспорт (updateVehicle)', () => {
    // Спочатку додаємо початкове авто
    const initialCar = new Car(1, 'OldBrand', 'Model', 500);
    service.vehiclesSignal.set([initialCar]); 
    
    // Створюємо оновлену версію цього ж авто (з тим самим ID)
    const updatedCar = new Car(1, 'NewBrand', 'Model', 800);
    service.updateVehicle(updatedCar);
    
    const vehicles = service.vehiclesSignal();
    expect(vehicles.length).toBe(1);
    expect(vehicles[0].brand).toBe('NewBrand'); // Має оновитись
    expect(vehicles[0].pricePerDay).toBe(800);  // Має оновитись
  });

  it('повинен видаляти транспорт за ID (deleteVehicle)', () => {
    // Додаємо два авто
    const car1 = new Car(1, 'BrandA', 'ModelA', 100);
    const car2 = new Car(2, 'BrandB', 'ModelB', 200);
    service.vehiclesSignal.set([car1, car2]);
    
    // Видаляємо перше
    service.deleteVehicle(1);
    
    const vehicles = service.vehiclesSignal();
    expect(vehicles.length).toBe(1);
    expect(vehicles[0].id).toBe(2); // Має залишитись тільки друге авто
  });
});