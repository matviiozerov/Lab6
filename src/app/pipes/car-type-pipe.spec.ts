import { CarTypePipe } from './car-type-pipe';
import { Car, Motorcycle } from '../models/vehicles';

describe('CarTypePipe', () => {
  let pipe: CarTypePipe;
  let mockVehicles: any[];

  beforeEach(() => {
    pipe = new CarTypePipe();
    mockVehicles = [
      new Car('1', 'Toyota', 'Camry', 1000),
      new Motorcycle('2', 'Yamaha', 'R1', 800)
    ];
  });

  it('створює екземпляр', () => {
    expect(pipe).toBeTruthy();
  });

  it('повинен фільтрувати за типом Car', () => {
    const result = pipe.transform(mockVehicles, ['Car']);
    expect(result.length).toBe(1);
    expect(result[0].type).toBe('Car');
  });

  it('повинен повертати всі авто, якщо категорії не передані', () => {
    const result = pipe.transform(mockVehicles, []);
    expect(result.length).toBe(2);
  });
});