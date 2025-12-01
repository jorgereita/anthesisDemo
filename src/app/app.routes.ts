import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

/**
 * Application routes configuration
 */
export const routes: Routes = [
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./components/emissions-dashboard/emissions-dashboard.component').then(m => m.EmissionsDashboardComponent),
    canActivate: [authGuard],
    data: { title: 'Dashboard' }
  },
  {
    path: 'about',
    loadComponent: () => import('./components/about/about.component').then(m => m.AboutComponent),
    canActivate: [authGuard],
    data: { title: 'About' }
  },
  {
    path: '**',
    redirectTo: '/dashboard'
  }
];

