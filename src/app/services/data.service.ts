import { Injectable, inject, signal, NgZone } from '@angular/core';
import { Database, ref, set, push, remove, onValue, update } from '@angular/fire/database';
import { BehaviorSubject } from 'rxjs';
import { IVehicle } from '../models/vehicle.interface';
import { VehicleFactory } from '../models/vehicle-factory';


export interface ICategory {
  id?: string;
  name: string;  // Наприклад: "Легкові авто (Car)"
  value: string; // Наприклад: "Car"
}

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

  // ДОДАНО: Сигнал для категорій
  public categoriesSignal = signal<ICategory[]>([]);

  constructor() {
    this.loadVehicles();
    this.loadCategories(); // ДОДАНО: Виклик завантаження категорій
  }

  // ДОДАНО: Зчитування категорій
  private loadCategories() {
    const catRef = ref(this.db, 'categories');
    onValue(catRef, (snapshot) => {
      this.ngZone.run(() => {
        const data = snapshot.val() as Record<string, any>;
        if (data) {
          const cats = Object.keys(data).map(key => ({
            id: key,
            ...data[key]
          }));
          this.categoriesSignal.set(cats);
        } else {
          this.categoriesSignal.set([]);
        }
      });
    });
  }

  // ДОДАНО: Створення категорії
  addCategory(category: ICategory): Promise<void> {
    const catRef = ref(this.db, 'categories');
    const newDocRef = push(catRef);
    return set(newDocRef, { name: category.name, value: category.value });
  }

  // ДОДАНО: Оновлення категорії
  updateCategory(category: ICategory): Promise<void> {
    const catRef = ref(this.db, `categories/${category.id}`);
    return set(catRef, { name: category.name, value: category.value });
  }

  // ДОДАНО: Видалення категорії (КАСКАДНЕ)
  async deleteCategory(categoryId: string, categoryValue: string): Promise<void> {
    // 1. Видаляємо саму категорію
    const catRef = ref(this.db, `categories/${categoryId}`);
    await remove(catRef);

    // 2. Знаходимо всі транспортні засоби, що належать до цієї категорії
    const vehiclesToDelete = this.vehiclesSignal().filter(v => v.type === categoryValue);
    
    // 3. Формуємо об'єкт для масового видалення (null у Firebase означає видалення)
    if (vehiclesToDelete.length > 0) {
      const updates: any = {};
      vehiclesToDelete.forEach(v => {
        updates[`${this.dbPath}/${v.id}`] = null; 
      });
      
      // Виконуємо масове оновлення/видалення
      const rootRef = ref(this.db);
      await update(rootRef, updates);
    }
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