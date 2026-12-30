import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { of, throwError } from 'rxjs';

import { OwnAppointment } from '../../domains/Appointment';
import { AppointmentService } from '../../services/appointment.service';
import { ProfileComponent } from './profile.component';

describe('ProfileComponent', () => {
  let fixture: ComponentFixture<ProfileComponent>;
  let service: jasmine.SpyObj<AppointmentService>;

  const appointment = (id: number, day: string, cancellable: boolean): OwnAppointment => ({
    id, resourceName: 'Clinic', dentalServiceName: 'Braces', type: 'CONSULTATION', status: 'BOOKED', cancellable,
    fromDateTime: `${day}T09:00:00+01:00`, toDateTime: `${day}T09:30:00+01:00`,
  });

  beforeEach(async () => {
    service = jasmine.createSpyObj('AppointmentService', ['fetchOwnAppointments', 'cancelAppointment']);
    await TestBed.configureTestingModule({
      imports: [ProfileComponent, NoopAnimationsModule],
      providers: [{ provide: AppointmentService, useValue: service }],
    }).compileComponents();
    service.fetchOwnAppointments.and.returnValue(of([
      appointment(1, '2999-01-11', true), appointment(2, '2999-01-12', false), appointment(3, '2020-01-13', false),
    ]));
    fixture = TestBed.createComponent(ProfileComponent);
    fixture.detectChanges();
  });

  const count = (text: string) => fixture.nativeElement.textContent.split(text).length - 1;

  it('offers to cancel only what the server allows, and the clinic for other upcoming ones', () => {
    expect(fixture.nativeElement.querySelectorAll('button').length).toBe(1);
    expect(count('please call the clinic')).toBe(1);
  });

  it('cancels and reloads the list', () => {
    service.cancelAppointment.and.returnValue(of(appointment(1, '2999-01-11', false)));
    fixture.nativeElement.querySelector('button').click();
    expect(service.cancelAppointment).toHaveBeenCalledOnceWith(1);
    expect(service.fetchOwnAppointments).toHaveBeenCalledTimes(2);
  });

  it('explains a refused cancellation', () => {
    service.cancelAppointment.and.returnValue(throwError(() => ({ status: 409 })));
    fixture.componentInstance.cancelAppointment(1);
    expect(fixture.componentInstance.showErrorModal).toBeTrue();
    expect(fixture.componentInstance.errorMessage).toContain('call the clinic');
  });
});
