import { VehicleFactory } from './vehicle-factory';
import { Car, Motorcycle, Truck, ElectricScooter, Bicycle } from './vehicles';

describe('VehicleFactory', () => {
  it('має створювати екземпляр Car', () => {
    const data = { type: 'Car', id: 1, brand: 'Ford', model: 'Focus', pricePerDay: 1000 };
    const vehicle = VehicleFactory.createVehicle(data);
    expect(vehicle).toBeInstanceOf(Car);
  });

  // ДОДАНО: Тест для Motorcycle (покриття гілки case 'Motorcycle')
  it('має створювати екземпляр Motorcycle', () => {
    const data = { type: 'Motorcycle', id: 2, brand: 'Yamaha', model: 'R1', pricePerDay: 800 };
    const vehicle = VehicleFactory.createVehicle(data);
    expect(vehicle).toBeInstanceOf(Motorcycle);
  });

  it('має створювати екземпляр Truck', () => {
    const data = { type: 'Truck', id: 3, brand: 'MAN', model: 'TGX', pricePerDay: 4000, payloadCapacity: 20 };
    const vehicle = VehicleFactory.createVehicle(data) as Truck; 
    expect(vehicle).toBeInstanceOf(Truck);
  });

  it('має створювати екземпляр ElectricScooter', () => {
    const data = { type: 'ElectricScooter', id: 4, brand: 'Xiaomi', model: 'Pro 2', pricePerDay: 250 };
    const vehicle = VehicleFactory.createVehicle(data);
    expect(vehicle).toBeInstanceOf(ElectricScooter);
  });

  // ДОДАНО: Тест для Bicycle (покриття гілки case 'Bicycle')
  it('має створювати екземпляр Bicycle', () => {
    const data = { type: 'Bicycle', id: 5, brand: 'Trek', model: 'Marlin', pricePerDay: 150 };
    const vehicle = VehicleFactory.createVehicle(data);
    expect(vehicle).toBeInstanceOf(Bicycle);
  });

  it('має викидати помилку для невідомого типу', () => {
    const data = { type: 'Spaceship', id: 99 };
    expect(() => VehicleFactory.createVehicle(data)).toThrowError('Невідомий тип транспортного засобу!');
  });
});