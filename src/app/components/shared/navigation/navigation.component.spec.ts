import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { BehaviorSubject } from 'rxjs';

import { AuthService } from '../../../services/auth.service';
import { NavigationComponent } from './navigation.component';

describe('NavigationComponent', () => {
  let fixture: ComponentFixture<NavigationComponent>;
  let currentUser: BehaviorSubject<unknown>;

  beforeEach(async () => {
    currentUser = new BehaviorSubject<unknown>(null);
    await TestBed.configureTestingModule({
      imports: [NavigationComponent],
      providers: [provideRouter([]), { provide: AuthService, useValue: { currentUser } }],
    }).compileComponents();

    fixture = TestBed.createComponent(NavigationComponent);
    fixture.detectChanges();
  });

  const links = () => fixture.nativeElement.querySelector('nav').textContent;

  it('offers registration and login to visitors', () => {
    expect(links()).toContain('Register');
    expect(links()).toContain('Log in');
    expect(links()).not.toContain('Log out');
  });

  it('offers appointments and logout to logged-in patients', () => {
    currentUser.next({ token: 'token' });
    fixture.detectChanges();
    expect(links()).toContain('My appointments');
    expect(links()).toContain('Log out');
    expect(links()).not.toContain('Log in');
  });

  it('opens and closes the phone menu', () => {
    const button = fixture.nativeElement.querySelector('button[aria-controls=phone-menu]');
    const menu = fixture.nativeElement.querySelector('#phone-menu');
    expect(menu.classList).toContain('hidden');

    button.click();
    fixture.detectChanges();
    expect(menu.classList).not.toContain('hidden');
    expect(button.getAttribute('aria-expanded')).toBe('true');

    button.click();
    fixture.detectChanges();
    expect(menu.classList).toContain('hidden');
  });
});
