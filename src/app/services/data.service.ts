import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { IVehicle } from '../models/vehicle.interface';
import { VehicleFactory } from '../models/vehicle-factory';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private dataUrl = 'https://api.jsonbin.io/v3/b/6a1b091c21f9ee59d29e26b4'; 
  
 // 1. Створюємо Signal для збереження списку транспорту
 public vehiclesSignal = signal<IVehicle[]>([]);
  
 constructor(private http: HttpClient) {
   // 2. КЛЮЧОВИЙ МОМЕНТ: викликаємо завантаження автоматично при старті додатка
   this.loadVehicles();
 }

 loadVehicles() {
   this.http.get<any>(this.dataUrl).pipe(
     map(response => {
       const dataArray = response.record || response; 
       return dataArray.map((item: any) => VehicleFactory.createVehicle(item));
     })
   ).subscribe({
     next: (data) => {
       // 3. Записуємо отримані з JSON дані у наш Signal
       this.vehiclesSignal.set(data);
     },
     error: (err) => {
       console.error('Помилка завантаження з JSON:', err);
     }
   });
 }

  addVehicle(vehicle: IVehicle) {
    // Оновлюємо сигнал, додаючи новий елемент
    this.vehiclesSignal.update(vehicles => [...vehicles, vehicle]);
  }

  updateVehicle(updatedVehicle: IVehicle) {
    this.vehiclesSignal.update(vehicles => 
      vehicles.map(v => v.id === updatedVehicle.id ? updatedVehicle : v)
    );
  }

  deleteVehicle(id: number) {
    this.vehiclesSignal.update(vehicles => vehicles.filter(v => v.id !== id));
  }
}