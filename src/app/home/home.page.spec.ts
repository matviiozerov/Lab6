import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';
import { HomePage } from './home.page';
import { AuthService } from '../services/auth.service';
import { DataService } from '../services/data.service';
import { of, BehaviorSubject } from 'rxjs'; // ДОДАНО BehaviorSubject
import { signal } from '@angular/core';

describe('HomePage', () => {
  let component: HomePage;
  let fixture: ComponentFixture<HomePage>;

  beforeEach(waitForAsync(() => {
    const mockAuthService = {
      user$: of(null)
    };

    // ЗМІНЕНО: Тепер використовуємо справжні BehaviorSubject замість простих об'єктів
    const mockDataService = {
      vehiclesSignal: signal([]),
      categoriesSignal: signal([]),
      selectedCategories$: new BehaviorSubject<string[]>([]), 
      searchTerm$: new BehaviorSubject<string>('') 
    };

    TestBed.configureTestingModule({
      imports: [IonicModule.forRoot(), HomePage],
      providers: [
        { provide: AuthService, useValue: mockAuthService },
        { provide: DataService, useValue: mockDataService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(HomePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('повинен створюватися', () => {
    expect(component).toBeTruthy();
  });
});