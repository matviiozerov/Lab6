import { Injectable, inject } from '@angular/core';
import { Database, ref, set, push, remove, onValue } from '@angular/fire/database';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private db = inject(Database);
  private dbPath = 'vehicles'; // Зміни на назву своєї колекції, якщо потрібно

  /**
   * 1. Зчитування даних з БД у режимі реального часу
   */
  getItems(): Observable<any[]> {
    const itemRef = ref(this.db, this.dbPath);
    
    return new Observable((observer) => {
      // onValue автоматично підписується на зміни за вказаним шляхом
      onValue(itemRef, (snapshot) => {
        // Явно вказуємо тип Record<string, any>, щоб уникнути помилки ts(7053)
        const data = snapshot.val() as Record<string, any>; 
        
        if (data) {
          const items = Object.keys(data).map(key => ({
            ...data[key],
            id: key // гарантуємо, що id відповідає ключу з Firebase
          }));
          observer.next(items);
        } else {
          // Якщо в базі порожньо, повертаємо пустий масив
          observer.next([]);
        }
      });
    });
  }

  /**
   * 2. Додавання нового запису у Firebase
   */
  addItem(item: any): Promise<void> {
    const itemCollectionRef = ref(this.db, this.dbPath);
    const newDocRef = push(itemCollectionRef); 
    
    item.id = newDocRef.key; 
    
    return set(newDocRef, item);
  }

  /**
   * 3. Редагування існуючого запису за id
   */
  updateItem(id: string, item: any): Promise<void> {
    const itemRef = ref(this.db, `${this.dbPath}/${id}`);
    return set(itemRef, item);
  }

  /**
   * 4. Видалення запису
   */
  deleteItem(id: string): Promise<void> {
    // Виправлено db на this.db (помилка ts(2663))
    const itemRef = ref(this.db, `${this.dbPath}/${id}`); 
    return remove(itemRef);
  }
}