import { IVehicle, ICargoCarrier } from './vehicle.interface';

export class Car implements IVehicle {
  type = 'Car';
  constructor(public id: number, public brand: string, public model: string, public pricePerDay: number) {}

  getRentalInfo(): string {
    return `Легкове авто: ${this.brand} ${this.model}. Ціна: ${this.pricePerDay} грн/день.`;
  }
}

export class Motorcycle implements IVehicle {
  type = 'Motorcycle';
  constructor(public id: number, public brand: string, public model: string, public pricePerDay: number) {}

  getRentalInfo(): string {
    return `Мотоцикл: ${this.brand} ${this.model}. Ціна: ${this.pricePerDay} грн/день.`;
  }
}

export class Truck implements IVehicle, ICargoCarrier {
  type = 'Truck';
  constructor(
    public id: number, 
    public brand: string, 
    public model: string, 
    public pricePerDay: number,
    public payloadCapacity: number
  ) {}

  getRentalInfo(): string {
    return `Вантажівка: ${this.brand} ${this.model}. Ціна: ${this.pricePerDay} грн/день.`;
  }

  getCargoInfo(): string {
    return `Вантажопідйомність: ${this.payloadCapacity} тонн.`;
  }
}

export class ElectricScooter implements IVehicle {
  type = 'ElectricScooter';
  constructor(public id: number, public brand: string, public model: string, public pricePerDay: number) {}

  getRentalInfo(): string {
    return `Електросамокат: ${this.brand} ${this.model}. Ціна: ${this.pricePerDay} грн/день.`;
  }
}

export class Bicycle implements IVehicle {
  type = 'Bicycle';
  constructor(
    public id: number, 
    public brand: string, 
    public model: string, 
    public pricePerDay: number
  ) {}

  getRentalInfo(): string {
    return `Велосипед: ${this.brand} ${this.model}. Ціна: ${this.pricePerDay} грн/день.`;
  }
}