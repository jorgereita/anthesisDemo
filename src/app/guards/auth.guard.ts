import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

/**
 * Route guard for authentication
 * Currently allows all routes (no restrictions)
 * Logic structure is in place for future authentication implementation
 */
export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);

 
  // Example structure:
  // const authService = inject(AuthService);
  // if (!authService.isAuthenticated()) {
  //   router.navigate(['/login']);
  //   return false;
  // }

  // For now, allow all routes
  return true;
};

