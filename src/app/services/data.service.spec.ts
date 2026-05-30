import { TestBed } from '@angular/core/testing';
import { DataService } from './data.service';
import { Database } from '@angular/fire/database';

describe('DataService (Firebase & Signals)', () => {
  let service: DataService;

  beforeEach(() => {
    // Перехоплюємо виклики Firebase до створення сервісу
    spyOn<any>(DataService.prototype, 'loadVehicles');
    spyOn<any>(DataService.prototype, 'loadCategories');

    TestBed.configureTestingModule({
      providers: [
        DataService,
        { provide: Database, useValue: {} }
      ]
    });
    service = TestBed.inject(DataService);
  });

  it('повинен успішно створюватися', () => {
    expect(service).toBeTruthy();
  });

  it('повинен оновлювати масив обраних категорій', () => {
    service.setCategories(['Car', 'Bicycle']);
    expect(service.selectedCategories$.getValue()).toEqual(['Car', 'Bicycle']);
  });

  it('повинен оновлювати рядок пошуку', () => {
    service.setSearchTerm('BMW');
    expect(service.searchTerm$.getValue()).toBe('BMW');
  });
});