import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'publicacion',
    pathMatch: 'full',
  },
  {
    path: 'publicacion',
    loadComponent: () => import('./paginasweb/publicacion/publicacion.page').then( m => m.PublicacionPage)
  },
  {
    path: 'crear-publicacion',
    loadComponent: () => import('./paginasweb/crear-publicacion/crear-publicacion.page').then( m => m.CrearPublicacionPage)
  },
];
