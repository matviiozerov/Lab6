import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';
import { ItemListComponent } from './item-list.component';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { Car, Truck } from '../../models/vehicles'; // Імпорт твоїх моделей

describe('ItemListComponent', () => {
  let component: ItemListComponent;
  let fixture: ComponentFixture<ItemListComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [IonicModule.forRoot(), ItemListComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ItemListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // ДОДАНО: Перевірка функції Type Guard (гілки true / false)
  it('isCargoCarrier має правильно визначати вантажівку', () => {
    const truck = new Truck(1, 'MAN', 'TGX', 1000, 20);
    const car = new Car(2, 'BMW', 'X5', 500);
    
    expect(component.isCargoCarrier(truck)).toBeTrue();
    expect(component.isCargoCarrier(car)).toBeFalse();
  });

  // ДОДАНО: Перевірка події зміни категорій
  it('onCategoriesChange має викликати setCategories у сервісі', () => {
    spyOn(component.dataService, 'setCategories');
    const mockEvent = { detail: { value: ['Car', 'Truck'] } };
    
    component.onCategoriesChange(mockEvent);
    expect(component.dataService.setCategories).toHaveBeenCalledWith(['Car', 'Truck']);
  });

  // ДОДАНО: Перевірка події пошуку з текстом і без (покриття гілки `|| ''`)
  it('onSearchChange має оновлювати пошук', () => {
    spyOn(component.dataService, 'setSearchTerm');
    
    // Гілка: є текст
    component.onSearchChange({ target: { value: 'Audi' } });
    expect(component.dataService.setSearchTerm).toHaveBeenCalledWith('Audi');

    // Гілка: тексту немає (undefined/null)
    component.onSearchChange({ target: { value: null } });
    expect(component.dataService.setSearchTerm).toHaveBeenCalledWith('');
  });

  // ДОДАНО: Перевірка методів роботи з формами (handleAdd, handleSaveEdit)
  it('handleAdd має викликати addVehicle та ховати форму', () => {
    spyOn(component.dataService, 'addVehicle');
    const newCar = new Car(99, 'Test', 'Car', 100);
    
    component.showAddForm = true;
    component.handleAdd(newCar);
    
    expect(component.dataService.addVehicle).toHaveBeenCalledWith(newCar);
    expect(component.showAddForm).toBeFalse();
  });

  it('handleSaveEdit має викликати updateVehicle та закривати режим редагування', () => {
    spyOn(component.dataService, 'updateVehicle');
    const updatedCar = new Car(99, 'Test', 'Car', 150);
    
    component.editingVehicle = updatedCar;
    component.handleSaveEdit(updatedCar);
    
    expect(component.dataService.updateVehicle).toHaveBeenCalledWith(updatedCar);
    expect(component.editingVehicle).toBeNull();
  });

  it('deleteItem має викликати deleteVehicle', () => {
    spyOn(component.dataService, 'deleteVehicle');
    component.deleteItem(1);
    expect(component.dataService.deleteVehicle).toHaveBeenCalledWith(1);
  });
});