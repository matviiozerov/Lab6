import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';
import { HeaderComponent } from './header.component';
import { AuthService } from '../../services/auth.service';
import { of } from 'rxjs';

describe('HeaderComponent', () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;

  beforeEach(waitForAsync(() => {
    // Створюємо заглушку для AuthService
    const mockAuthService = {
      user$: of(null), // Імітуємо відсутність юзера (не залогінений)
      logout: jasmine.createSpy('logout')
    };

    TestBed.configureTestingModule({
      imports: [IonicModule.forRoot(), HeaderComponent],
      providers: [
        { provide: AuthService, useValue: mockAuthService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('повинен створюватися', () => {
    expect(component).toBeTruthy();
  });
});