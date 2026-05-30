import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class LoginPage {
  email = '';
  password = '';
  errorMessage = '';

  private authService = inject(AuthService);
  private router = inject(Router);

  async onLogin() {
    try {
      await this.authService.login(this.email, this.password);
      // Якщо успішно, переходимо на головну сторінку
      this.router.navigate(['/home']); 
    } catch (error: any) {
      this.errorMessage = 'Помилка входу. Перевірте email та пароль.';
      console.error(error);
    }
  }
}