import { VehicleFactory } from './vehicle-factory';
import { Car, Motorcycle, Truck, ElectricScooter } from './vehicles';

describe('VehicleFactory', () => {
  it('має створювати екземпляр Car', () => {
    const data = { type: 'Car', id: 1, brand: 'Ford', model: 'Focus', pricePerDay: 1000 };
    const vehicle = VehicleFactory.createVehicle(data);
    expect(vehicle).toBeInstanceOf(Car);
    expect(vehicle.brand).toBe('Ford');
  });

  it('має створювати екземпляр Truck з вантажопідйомністю', () => {
    const data = { type: 'Truck', id: 2, brand: 'MAN', model: 'TGX', pricePerDay: 4000, payloadCapacity: 20 };
    // Приводимо тип до Truck, щоб перевірити специфічну властивість
    const vehicle = VehicleFactory.createVehicle(data) as Truck; 
    expect(vehicle).toBeInstanceOf(Truck);
    expect(vehicle.payloadCapacity).toBe(20);
  });

  it('має створювати екземпляр ElectricScooter', () => {
    const data = { type: 'ElectricScooter', id: 3, brand: 'Xiaomi', model: 'Pro 2', pricePerDay: 250 };
    const vehicle = VehicleFactory.createVehicle(data);
    expect(vehicle).toBeInstanceOf(ElectricScooter);
  });

  it('має викидати помилку для невідомого типу транспорту', () => {
    const data = { type: 'Spaceship', id: 99, brand: 'SpaceX', model: 'Falcon', pricePerDay: 99999 };
    expect(() => VehicleFactory.createVehicle(data)).toThrowError('Невідомий тип транспортного засобу!');
  });
});