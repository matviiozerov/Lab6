import { IVehicle } from './vehicle.interface';
import { Car, Motorcycle, Truck, ElectricScooter } from './vehicles';

export class VehicleFactory {
  // Фабричний метод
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
      default:
        throw new Error('Невідомий тип транспортного засобу!');
    }
  }
}