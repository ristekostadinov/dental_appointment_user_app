import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree } from '@angular/router';

import { AuthGuard } from './auth.guard';

describe('AuthGuard', () => {
  const open = () =>
    TestBed.inject(AuthGuard).canActivate({} as ActivatedRouteSnapshot, { url: '/profile' } as RouterStateSnapshot);

  afterEach(() => localStorage.removeItem('authenticatedPatient'));

  it('lets a signed-in patient through', () => {
    localStorage.setItem('authenticatedPatient', JSON.stringify({ token: 'abc' }));
    expect(open()).toBe(true);
  });

  it('sends everyone else to the login page', () => {
    localStorage.removeItem('authenticatedPatient');
    expect((open() as UrlTree).toString()).toContain('/login');
  });
});
