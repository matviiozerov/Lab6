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

  it('повинен створювати екземпляр пайпу', () => {
    expect(pipe).toBeTruthy();
  });

  it('повинен фільтрувати список тільки за типом Car', () => {
    const result = pipe.transform(mockVehicles, ['Car']);
    expect(result.length).toBe(1);
    expect(result[0].type).toBe('Car');
    expect(result[0].brand).toBe('Toyota');
  });

  it('повинен повертати весь список, якщо категорії не вибрані (порожній масив)', () => {
    const result = pipe.transform(mockVehicles, []);
    expect(result.length).toBe(2);
  });

  it('повинен повертати весь список, якщо категорії передані як null', () => {
    const result = pipe.transform(mockVehicles, null);
    expect(result.length).toBe(2);
  });

  it('повинен повертати порожній масив, якщо на вхід не передано транспортних засобів', () => {
    const result = pipe.transform(null, ['Car']);
    expect(result).toEqual([]);
  });
});