import { Pipe, PipeTransform } from '@angular/core';
import { IVehicle } from '../models/vehicle.interface';

@Pipe({
  name: 'carType',
  standalone: true
})
export class CarTypePipe implements PipeTransform {
  // Приймає масив транспорту і масив вибраних категорій
  transform(vehicles: IVehicle[] | null, categories: string[] | null): IVehicle[] {
    if (!vehicles) return [];
    if (!categories || categories.length === 0) return vehicles; // Якщо нічого не вибрано - показуємо все

    return vehicles.filter(v => categories.includes(v.type));
  }
}