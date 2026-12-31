import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { CategoryService } from '../../services/category.service';
import { LocationService } from '../../services/location.service';
import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [
        { provide: LocationService, useValue: { getLocations: () => of([{ id: 1, name: 'Skopje' }]) } },
        { provide: CategoryService, useValue: { getCategories: () => of([{ id: 2, name: 'Endodontics' }]) } },
      ],
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  const text = () => fixture.nativeElement.querySelector('form').textContent;

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows no messages before the form is used', () => {
    expect(text()).not.toContain('is required');
  });

  it('shows the message of a skipped field only', () => {
    fixture.nativeElement.querySelector('#location').dispatchEvent(new Event('blur'));
    fixture.detectChanges();
    expect(text()).toContain('Location is required.');
    expect(text()).not.toContain('Category is required.');
  });

  it('shows both messages when searching with an empty form', () => {
    fixture.nativeElement.querySelector('button[type=submit]').click();
    fixture.detectChanges();
    expect(text()).toContain('Location is required.');
    expect(text()).toContain('Category is required.');
  });
});
