import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'login', // ДОДАНО: новий маршрут для логіну
    loadComponent: () => import('./login/login.page').then((m) => m.LoginPage),
  },
  {
    path: '',
    // Можеш залишити 'home' або змінити на 'login', щоб спочатку відкривалася форма входу
    redirectTo: 'login', 
    pathMatch: 'full',
  },
];