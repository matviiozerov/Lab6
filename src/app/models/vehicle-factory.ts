import { IVehicle } from './vehicle.interface';
// Додаємо Bicycle до імпорту
import { Car, Motorcycle, Truck, ElectricScooter, Bicycle } from './vehicles';

export class VehicleFactory {
  static createVehicle(data: any): IVehicle {
    switch (data.type) {
      case 'Car':
        return new Car(data.id, data.brand, data.model, data.pricePerDay);
      case 'Motorcycle':
        return new Motorcycle(data.id, data.brand, data.model, data.pricePerDay);
      case 'Truck':
        return new Truck(data.id, data.brand, data.model, data.pricePerDay, data.payloadCapacity);
      case 'ElectricScooter':
        return new ElectricScooter(data.id, data.brand, data.model, data.pricePerDay);
      // ДОДАНО НОВИЙ КЕЙС:
      case 'Bicycle':
        return new Bicycle(data.id, data.brand, data.model, data.pricePerDay);
      default:
        throw new Error('Невідомий тип транспортного засобу!');
    }
  }
}