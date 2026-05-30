import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';
import { IVehicle } from '../models/vehicle.interface';
import { VehicleFactory } from '../models/vehicle-factory';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private dataUrl = 'https://api.jsonbin.io/v3/b/6a1b091c21f9ee59d29e26b4'; 
  
  public vehiclesSignal = signal<IVehicle[]>([]);
  
  // 1 бал: Зберігаємо масив обраних категорій (за замовчуванням порожній = показувати всі)
  public selectedCategories$ = new BehaviorSubject<string[]>([]); 
  
  // 1 бал: Зберігаємо текст для фільтрації "за іншими значеннями" (бренд/модель)
  public searchTerm$ = new BehaviorSubject<string>(''); 
  
  constructor(private http: HttpClient) {
    this.loadVehicles();
  }

  loadVehicles() {
    this.http.get<any>(this.dataUrl).pipe(
      map(response => {
        const dataArray = response.record || response; 
        return dataArray.map((item: any) => VehicleFactory.createVehicle(item));
      })
    ).subscribe({
      next: (data) => this.vehiclesSignal.set(data),
      error: (err) => console.error('Помилка завантаження з JSON:', err)
    });
  }

  // Оновлюємо масив категорій
  setCategories(categories: string[]) {
    this.selectedCategories$.next(categories);
  }

  // Оновлюємо текст пошуку
  setSearchTerm(term: string) {
    this.searchTerm$.next(term);
  }

  addVehicle(vehicle: IVehicle) {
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