import { Injectable, inject } from '@angular/core';
import { Auth, signInWithEmailAndPassword, signOut, authState, User } from '@angular/fire/auth';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private auth = inject(Auth);
  
  // Observable, який автоматично відслідковує, чи залогінений юзер
  public readonly user$: Observable<User | null> = authState(this.auth);

  // Метод для входу
  login(email: string, pass: string) {
    return signInWithEmailAndPassword(this.auth, email, pass);
  }

  // Метод для виходу
  logout() {
    return signOut(this.auth);
  }
}