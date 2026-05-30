import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule, ModalController } from '@ionic/angular';
import { ManageCategoriesComponent } from './manage-categories.component';
import { DataService } from '../../services/data.service';
import { FormsModule } from '@angular/forms';

describe('ManageCategoriesComponent', () => {
    let component: ManageCategoriesComponent;
    let fixture: ComponentFixture<ManageCategoriesComponent>;
    let mockDataService: any;
    let mockModalCtrl: any; // ПОВЕРТАЄМО ЗМІННУ
  
    beforeEach(waitForAsync(() => {
      mockDataService = {
        categoriesSignal: jasmine.createSpy('categoriesSignal').and.returnValue([]),
        addCategory: jasmine.createSpy('addCategory').and.returnValue(Promise.resolve()),
        updateCategory: jasmine.createSpy('updateCategory').and.returnValue(Promise.resolve()),
        deleteCategory: jasmine.createSpy('deleteCategory').and.returnValue(Promise.resolve())
      };
  
      // СТВОРЮЄМО МОК
      mockModalCtrl = {
        dismiss: jasmine.createSpy('dismiss')
      };
  
      TestBed.configureTestingModule({
        imports: [IonicModule.forRoot(), FormsModule, ManageCategoriesComponent],
        providers: [
          { provide: DataService, useValue: mockDataService },
          { provide: ModalController, useValue: mockModalCtrl } // ДОДАЄМО В ПРОВАЙДЕРИ
        ]
      }).compileComponents();
  
      fixture = TestBed.createComponent(ManageCategoriesComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
    }));

  it('повинен створюватися', () => {
    expect(component).toBeTruthy();
  });

  it('повинен викликати dismiss() при закритті', () => {
    component.dismiss();
    expect(mockModalCtrl.dismiss).toHaveBeenCalled(); 
  });

  it('не повинен додавати категорію, якщо поля порожні (перевірка валідації)', async () => {
    component.newCategoryName = '   '; // пусті пробіли
    component.newCategoryValue = '';
    await component.addCategory();
    
    expect(mockDataService.addCategory).not.toHaveBeenCalled();
  });

  it('повинен додавати категорію та очищати поля, якщо дані валідні', async () => {
    component.newCategoryName = 'Човни';
    component.newCategoryValue = 'Boat';
    
    await component.addCategory();
    
    expect(mockDataService.addCategory).toHaveBeenCalledWith({ name: 'Човни', value: 'Boat' });
    expect(component.newCategoryName).toBe('');
    expect(component.newCategoryValue).toBe('');
  });

  it('повинен викликати каскадне видалення', async () => {
    await component.deleteCategory('cat_1', 'Boat');
    expect(mockDataService.deleteCategory).toHaveBeenCalledWith('cat_1', 'Boat');
  });
});