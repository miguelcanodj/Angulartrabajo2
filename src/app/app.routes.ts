import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./registro/registro.component').then(m => m.RegistroComponent)
  },
  { path: '**', redirectTo: '' }
];
