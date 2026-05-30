import { Injectable, inject, signal, NgZone } from '@angular/core';
import { Database, ref, set, push, remove, onValue } from '@angular/fire/database';
import { BehaviorSubject } from 'rxjs';
import { IVehicle } from '../models/vehicle.interface';
import { VehicleFactory } from '../models/vehicle-factory';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private db = inject(Database);
  private ngZone = inject(NgZone); // Інжектуємо NgZone для стабілізації Change Detection
  private dbPath = 'vehicles';

  public vehiclesSignal = signal<IVehicle[]>([]);
  public selectedCategories$ = new BehaviorSubject<string[]>([]);
  public searchTerm$ = new BehaviorSubject<string>('');

  constructor() {
    this.loadVehicles();
  }

  /**
   * Зчитування даних з БД у режимі реального часу з обробкою зони Angular
   */
  private loadVehicles() {
    const itemRef = ref(this.db, this.dbPath);
    
    onValue(itemRef, (snapshot) => {
      // Запускаємо всередині зони Angular, щоб інтерфейс миттєво реагував на зміни
      this.ngZone.run(() => {
        const data = snapshot.val() as Record<string, any>; 
        
        if (data) {
          try {
            const items = Object.keys(data).map(key => {
              const vehicleData = data[key];
              // Перетворюємо сирі дані з Firebase назад у класи з методами через фабрику
              return VehicleFactory.createVehicle({
                ...vehicleData,
                id: key
              });
            });
            this.vehiclesSignal.set(items);
          } catch (error) {
            console.error('Помилка фабрики при відновленні об’єктів з Firebase:', error);
          }
        } else {
          this.vehiclesSignal.set([]);
        }
      });
    }, (error) => {
      console.error('Помилка Firebase! Перевір вкладку Rules у консолі:', error);
    });
  }

  /**
   * Додавання запису з явним перетворенням класу в чистий JSON
   */
  addVehicle(vehicle: IVehicle): Promise<void> {
    const itemCollectionRef = ref(this.db, this.dbPath);
    const newDocRef = push(itemCollectionRef); 
    
    // Явно збираємо прості поля, щоб уникнути проблем із прототипами класів
    const vehicleData: any = {
      id: newDocRef.key,
      type: vehicle.type,
      brand: vehicle.brand,
      model: vehicle.model,
      pricePerDay: vehicle.pricePerDay
    };

    // Якщо це вантажівка, зберігаємо специфічне поле
    if ('payloadCapacity' in vehicle) {
      vehicleData.payloadCapacity = (vehicle as any).payloadCapacity;
    }
    
    return set(newDocRef, vehicleData);
  }

  /**
   * Редагування запису
   */
  updateVehicle(vehicle: IVehicle): Promise<void> {
    const itemRef = ref(this.db, `${this.dbPath}/${vehicle.id}`);
    
    const vehicleData: any = {
      id: vehicle.id,
      type: vehicle.type,
      brand: vehicle.brand,
      model: vehicle.model,
      pricePerDay: vehicle.pricePerDay
    };

    if ('payloadCapacity' in vehicle) {
      vehicleData.payloadCapacity = (vehicle as any).payloadCapacity;
    }
    
    return set(itemRef, vehicleData);
  }

  /**
   * Видалення запису
   */
  deleteVehicle(id: string): Promise<void> {
    const itemRef = ref(this.db, `${this.dbPath}/${id}`); 
    return remove(itemRef);
  }

  setCategories(categories: string[]) {
    this.selectedCategories$.next(categories);
  }

  setSearchTerm(term: string) {
    this.searchTerm$.next(term);
  }
}